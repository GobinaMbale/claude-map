// graph.mjs — construction du graphe relationnel (nœuds + arêtes).
// Responsabilité unique : dériver les liens réels entre éléments.
// 100 % générique : aucun nom de fichier codé en dur.
//   - liens Markdown résolus entre fichiers connus  → arête « ref »
//   - références [[wiki]]                            → arête « ref »
//   - outils allowed-tools                           → arête « tool »

import path from 'node:path';
import { read, normPath, parseFrontmatter } from './util.mjs';

// categories = [{ key, color, items:[{ path, name, ... }] }, ...]
export function buildGraph(categories, projectRoot) {
  const nodes = [];
  const edges = [];
  const seen = new Set();
  const byPath = new Map();  // chemin absolu normalisé -> id
  const bySlug = new Map();  // slug / nom -> id
  const tools = new Map();

  // 1) Un nœud par élément
  for (const c of categories) {
    for (const it of c.items) {
      const id = it.path;
      nodes.push({ id, label: it.name, cat: c.key, color: c.color });
      byPath.set(normPath(path.resolve(projectRoot, it.path)), id);
      const base = path.basename(it.path).replace(/\.[^.]+$/, '').toLowerCase();
      if (!bySlug.has(base)) bySlug.set(base, id);
      const nm = String(it.name).toLowerCase();
      if (!bySlug.has(nm)) bySlug.set(nm, id);
    }
  }

  const addEdge = (s, t, type) => {
    if (!s || !t || s === t) return;
    const key = s + '|' + t + '|' + type;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ s, t, type });
  };

  // 2) Arêtes depuis le contenu réel de chaque fichier
  for (const c of categories) {
    for (const it of c.items) {
      const abs = path.resolve(projectRoot, it.path);
      const content = read(abs);
      const { data, body } = parseFrontmatter(content);
      const text = body || content;

      let m;
      const linkRe = /\]\(([^)\s]+)\)/g;
      while ((m = linkRe.exec(text))) {
        let tgt = m[1].split('#')[0].trim();
        if (!tgt || /^(https?:|mailto:|tel:|#)/i.test(tgt)) continue;
        const found = byPath.get(normPath(path.resolve(path.dirname(abs), tgt)));
        if (found) addEdge(it.path, found, 'ref');
      }

      const wikiRe = /\[\[([a-z0-9_-]+)\]\]/gi;
      while ((m = wikiRe.exec(text))) {
        const found = bySlug.get(m[1].toLowerCase());
        if (found) addEdge(it.path, found, 'ref');
      }

      let at = data['allowed-tools'];
      if (at) {
        if (!Array.isArray(at)) at = [at];
        for (const raw of at) {
          const toolName = String(raw).split('(')[0].trim();
          if (!toolName) continue;
          const tid = 'tool:' + toolName;
          if (!tools.has(tid)) { tools.set(tid, true); nodes.push({ id: tid, label: toolName, cat: 'tool', color: '#f97316' }); }
          addEdge(it.path, tid, 'tool');
        }
      }
    }
  }

  return { nodes, edges };
}