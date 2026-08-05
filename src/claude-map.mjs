#!/usr/bin/env node
// claude-map — Génère une carte HTML autoportante d'un dossier .claude/
//
// Portable : Node >= 16, aucune dépendance (fs/path natifs uniquement).
// Fonctionne sur N'IMPORTE QUEL projet possédant un .claude/.
//
// Usage :
//   node claude-map.mjs [chemin] [-o sortie.html] [--open]
//     chemin  : racine d'un projet, OU un dossier .claude/ directement (défaut: .)
//     -o      : fichier HTML de sortie (défaut: <chemin>/claude-map.report.html)
//     --open  : tente d'ouvrir le rapport dans le navigateur
//
// Ce fichier n'est qu'un orchestrateur : la logique vit dans ./lib/*
//   util.mjs   → helpers FS / parsing         scan.mjs  → extraction par catégorie
//   graph.mjs  → relations (nœuds/arêtes)      model.mjs → assemblage du modèle
//   render.mjs → templating HTML + assets      lib/assets/{styles.css, app.js}

import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { isDir } from './lib/util.mjs';
import { buildModel } from './lib/model.mjs';
import { renderHtml } from './lib/render.mjs';

// ----- Arguments -----------------------------------------------------------
function parseArgs(argv) {
  const opts = { inputPath: '.', outPath: null, openAfter: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-o' || a === '--out') opts.outPath = argv[++i];
    else if (a === '--open') opts.openAfter = true;
    else if (a === '-h' || a === '--help') { printHelp(); process.exit(0); }
    else if (!a.startsWith('-')) opts.inputPath = a;
  }
  return opts;
}
function printHelp() {
  console.log('claude-map — carte HTML d\'un dossier .claude/');
  console.log('  node claude-map.mjs [chemin] [-o sortie.html] [--open]');
}

// ----- Résolution des chemins : accepte un projet OU un .claude/ direct -----
function resolvePaths(inputPath, outPath) {
  const resolved = path.resolve(inputPath);
  let claudeDir, projectRoot;
  if (path.basename(resolved) === '.claude' && isDir(resolved)) {
    claudeDir = resolved;
    projectRoot = path.dirname(resolved);
  } else {
    claudeDir = path.join(resolved, '.claude');
    projectRoot = resolved;
  }
  if (!isDir(claudeDir)) {
    console.error('Erreur : aucun dossier .claude/ trouvé à ' + claudeDir);
    process.exit(1);
  }
  return { claudeDir, projectRoot, outPath: outPath || path.join(projectRoot, 'claude-map.report.html') };
}

function openInBrowser(file) {
  const platform = process.platform;
  const cmd = platform === 'win32' ? 'cmd' : (platform === 'darwin' ? 'open' : 'xdg-open');
  const args = platform === 'win32' ? ['/c', 'start', '', file] : [file];
  execFile(cmd, args, () => {});
}

// ----- Point d'entrée ------------------------------------------------------
function main() {
  const { inputPath, outPath, openAfter } = parseArgs(process.argv.slice(2));
  const ctx = resolvePaths(inputPath, outPath);

  const model = buildModel(ctx);
  fs.writeFileSync(ctx.outPath, renderHtml(model), 'utf8');

  console.log('✔ Carte générée : ' + ctx.outPath);
  console.log('  ' + model.total + ' éléments · ' +
    model.categories.map((c) => c.items.length + ' ' + c.label.toLowerCase()).join(' · '));

  if (openAfter) openInBrowser(ctx.outPath);
}

main();