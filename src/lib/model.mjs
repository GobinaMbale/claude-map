// model.mjs — assemble le modèle de données consommé par la page HTML.
// Responsabilité unique : orchestrer scan + graphe + arbre en un objet unique.

import path from 'node:path';
import { isDir, listDir, relFrom } from './util.mjs';
import { scanAll } from './scan.mjs';
import { buildGraph } from './graph.mjs';

// Métadonnées d'affichage des catégories (ordre, icône, couleur, libellé).
const CATEGORIES = [
  { key: 'skills',   label: 'Skills',    icon: '🧩', color: '#6366f1', desc: 'Procédures packagées (SKILL.md) que Claude peut suivre.' },
  { key: 'commands', label: 'Commandes', icon: '⌘',  color: '#0ea5e9', desc: 'Slash-commandes déclenchables (/nom).' },
  { key: 'agents',   label: 'Agents',    icon: '🤖', color: '#8b5cf6', desc: 'Sous-agents spécialisés avec leurs propres outils.' },
  { key: 'rules',    label: 'Règles',    icon: '📏', color: '#10b981', desc: 'Conventions projet (non standard — pointées depuis CLAUDE.md).' },
  { key: 'memory',   label: 'Mémoire',   icon: '🧠', color: '#f59e0b', desc: 'Instructions chargées à chaque session (CLAUDE.md).' },
  { key: 'hooks',    label: 'Réglages',  icon: '⚙️', color: '#64748b', desc: 'settings.json : hooks, permissions, environnement.' },
];

function buildTree(dir) {
  const node = { name: path.basename(dir), type: 'dir', children: [] };
  for (const name of listDir(dir)) {
    const p = path.join(dir, name);
    if (isDir(p)) node.children.push(buildTree(p));
    else node.children.push({ name, type: 'file' });
  }
  return node;
}

// ctx = { claudeDir, projectRoot }
export function buildModel(ctx) {
  const scanned = scanAll(ctx);
  const categories = CATEGORIES.map((c) => ({ ...c, items: scanned[c.key] || [] }));

  return {
    project: path.basename(ctx.projectRoot),
    claudeDir: relFrom(ctx.projectRoot, ctx.claudeDir) || '.claude',
    generatedAt: new Date().toISOString(),
    categories,
    tree: buildTree(ctx.claudeDir),
    graph: buildGraph(categories, ctx.projectRoot),
    total: categories.reduce((n, c) => n + c.items.length, 0),
  };
}