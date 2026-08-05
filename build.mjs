#!/usr/bin/env node
// build.mjs — bundle la source multi-fichiers (src/) en UN seul fichier
// autonome (bin/claude-map.mjs), sans aucune dépendance externe.
//
// Principe : on concatène les modules dans l'ordre de dépendance, on retire
// les imports/exports internes, on dédoublonne les imports node:, et on inline
// les assets (styles.css, app.js) via globalThis.__CLAUDE_MAP_ASSETS.
//
// Usage : node build.mjs   →   écrit bin/claude-map.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, 'src');
const OUT = path.join(HERE, 'bin', 'claude-map.mjs');

// Ordre de dépendance : util → scan → graph → model → render → entrée.
const MODULES = [
  'lib/util.mjs',
  'lib/scan.mjs',
  'lib/graph.mjs',
  'lib/model.mjs',
  'lib/render.mjs',
  'claude-map.mjs',
];

const externalImports = new Map(); // texte de ligne -> true (dédup)
const bodies = [];

for (const rel of MODULES) {
  let text = fs.readFileSync(path.join(SRC, rel), 'utf8');

  // Retire chaque déclaration `import ... from '...';` (mono OU multi-lignes,
  // ancrée en début de ligne). Les imports node: sont collectés (dédupliqués),
  // les imports internes ('./...') sont simplement supprimés.
  text = text.replace(/^import\b[^;]*?from\s+'([^']+)';/gm, (stmt, source) => {
    if (source.startsWith('node:')) externalImports.set(stmt.replace(/\s+/g, ' ').trim(), true);
    return '';
  });
  // Retire le mot-clé `export` (garde l'indentation), et le shebang éventuel.
  text = text.replace(/^(\s*)export\s+/gm, '$1').replace(/^#!.*\r?\n/, '');

  bodies.push('// ===== ' + rel + ' =====\n' + text.trim());
}

// Assets inline
const styles = fs.readFileSync(path.join(SRC, 'lib', 'assets', 'styles.css'), 'utf8');
const app = fs.readFileSync(path.join(SRC, 'lib', 'assets', 'app.js'), 'utf8');
const assetsLine = 'globalThis.__CLAUDE_MAP_ASSETS = ' +
  JSON.stringify({ 'styles.css': styles, 'app.js': app }) + ';';

const out = [
  '#!/usr/bin/env node',
  '// claude-map — fichier autonome généré par build.mjs. NE PAS ÉDITER À LA MAIN.',
  '// Source : src/ (multi-fichiers). Régénérer : node build.mjs',
  '',
  [...externalImports.keys()].join('\n'),
  '',
  assetsLine,
  '',
  bodies.join('\n\n'),
  '',
].join('\n');

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out, 'utf8');
console.log('✔ Bundle écrit : ' + path.relative(HERE, OUT) + ' (' + out.length + ' octets)');

// Copie le bundle dans l'extension VS Code (self-contained) si elle est présente.
const VSCODE_MEDIA = path.join(HERE, 'vscode-extension', 'media');
if (fs.existsSync(path.join(HERE, 'vscode-extension'))) {
  fs.mkdirSync(VSCODE_MEDIA, { recursive: true });
  fs.copyFileSync(OUT, path.join(VSCODE_MEDIA, 'claude-map.mjs'));
  console.log('✔ Copié vers : ' + path.relative(HERE, path.join(VSCODE_MEDIA, 'claude-map.mjs')));
}