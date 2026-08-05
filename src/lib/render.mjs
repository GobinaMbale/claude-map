// render.mjs — produit la page HTML autoportante finale.
// Responsabilité unique : templating. Lit les assets (styles.css, app.js),
// les inline avec le modèle sérialisé pour un fichier 100 % autonome.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// En mode multi-fichiers on lit les assets sur le disque. Le bundle autonome
// (build.mjs) injecte globalThis.__CLAUDE_MAP_ASSETS et court-circuite le disque.
const INLINE = globalThis.__CLAUDE_MAP_ASSETS || null;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const asset = (name) => (INLINE ? INLINE[name] : fs.readFileSync(path.join(HERE, 'assets', name), 'utf8'));

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

export function renderHtml(model) {
  const css = asset('styles.css');
  const js = asset('app.js');
  // On échappe `<` dans le JSON pour ne pas fermer prématurément la balise <script>.
  const dataJson = JSON.stringify(model).replace(/</g, '\\u003c');

  return '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>Carte .claude — ' + escapeHtml(model.project) + '</title>\n' +
    '<style>\n' + css + '\n</style>\n</head>\n<body>\n' +
    '<div id="app"></div>\n' +
    '<script>const DATA = ' + dataJson + ';</script>\n' +
    '<script>\n' + js + '\n</script>\n</body>\n</html>\n';
}