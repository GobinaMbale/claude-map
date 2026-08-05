// util.mjs — helpers purs (FS, parsing frontmatter/Markdown, chemins).
// Aucune dépendance, aucun état global : tout ce qui dépend du projet reçoit
// `projectRoot` en argument.

import fs from 'node:fs';
import path from 'node:path';

// ----- FS -----------------------------------------------------------------
export function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch { return false; } }
export function isFile(p) { try { return fs.statSync(p).isFile(); } catch { return false; } }
export function read(p) { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }
export function listDir(p) { try { return fs.readdirSync(p).sort(); } catch { return []; } }
export function relFrom(projectRoot, p) { return path.relative(projectRoot, p).split(path.sep).join('/'); }
export function normPath(p) { return path.resolve(p).replace(/\\/g, '/').toLowerCase(); }

export function walkMd(dir, cb) {
  for (const name of listDir(dir)) {
    const p = path.join(dir, name);
    if (isDir(p)) walkMd(p, cb);
    else if (name.endsWith('.md')) cb(p);
  }
}

// ----- Frontmatter YAML (sous-ensemble : key: value, listes [a,b]) ---------
export function parseFrontmatter(content) {
  if (!content.startsWith('---')) return { data: {}, body: content };
  const end = content.indexOf('\n---', 3);
  if (end === -1) return { data: {}, body: content };
  const raw = content.slice(3, end).replace(/^\r?\n/, '');
  const body = content.slice(content.indexOf('\n', end + 1) + 1);
  const data = {};
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    data[m[1]] = parseYamlValue(m[2]);
  }
  return { data, body };
}
function parseYamlValue(v) {
  v = v.trim();
  if (v === '') return '';
  if (v.startsWith('[') && v.endsWith(']')) {
    return v.slice(1, -1).split(',').map((s) => stripQuotes(s.trim())).filter(Boolean);
  }
  return stripQuotes(v);
}
function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

// ----- Extraction Markdown (titres / paragraphe / liens) -------------------
export function firstHeading(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : null;
}
export function firstParagraph(body) {
  for (const l of body.split(/\r?\n/)) {
    const t = l.trim();
    if (!t) continue;
    if (t.startsWith('#') || t.startsWith('>') || t.startsWith('---') || t.startsWith('|')) continue;
    return t.replace(/[*`_]/g, '').slice(0, 300);
  }
  return '';
}
export function headings(body, max = 12) {
  const out = [];
  const re = /^(#{1,3})\s+(.+)$/gm;
  let m;
  while ((m = re.exec(body)) && out.length < max) {
    out.push({ level: m[1].length, text: m[2].trim().replace(/[*`_]/g, '') });
  }
  return out;
}
export function findLinks(body) {
  const links = new Set();
  const wiki = /\[\[([a-z0-9-]+)\]\]/gi;
  let m;
  while ((m = wiki.exec(body))) links.add(m[1]);
  return [...links];
}

// ----- Métadonnées de carte + bornage du contenu détaillé ------------------
export function buildMeta(obj) {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) continue;
    out.push({ k, v: Array.isArray(v) ? v.join(', ') : String(v) });
  }
  return out;
}

export const MAX_CONTENT_CHARS = 120000;
export function clip(text) {
  const t = (text || '').trim();
  if (t.length <= MAX_CONTENT_CHARS) return t;
  return t.slice(0, MAX_CONTENT_CHARS) + '\n\n… (contenu tronqué pour l\'affichage)';
}