// scan.mjs — extraction des éléments d'un dossier .claude/ par catégorie.
// Responsabilité unique : lire le disque et produire des objets d'éléments
// (nom, description, chemin, méta, contenu complet). Aucune notion de rendu.

import path from 'node:path';
import {
  isDir, isFile, read, listDir, relFrom, walkMd,
  parseFrontmatter, firstHeading, firstParagraph, headings, findLinks,
  buildMeta, clip,
} from './util.mjs';

// ctx = { claudeDir, projectRoot }
export function scanAll(ctx) {
  return {
    skills: scanSkills(ctx),
    commands: scanCommands(ctx),
    agents: scanAgents(ctx),
    rules: scanRules(ctx),
    memory: scanMemory(ctx),
    hooks: scanHooks(ctx),
  };
}

function scanSkills({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'skills');
  if (!isDir(base)) return [];
  const items = [];
  for (const name of listDir(base)) {
    const dir = path.join(base, name);
    if (!isDir(dir)) continue;
    const skillFile = path.join(dir, 'SKILL.md');
    if (!isFile(skillFile)) continue;
    const { data, body } = parseFrontmatter(read(skillFile));
    const extra = listDir(dir).filter((f) => f !== 'SKILL.md');
    items.push({
      name: data.name || name,
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, skillFile),
      meta: buildMeta({ 'fichiers joints': extra.length ? extra.join(', ') : null }),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanCommands({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'commands');
  if (!isDir(base)) return [];
  const items = [];
  walkMd(base, (file) => {
    const { data, body } = parseFrontmatter(read(file));
    const relFromBase = path.relative(base, file).split(path.sep).join('/');
    const invoke = '/' + relFromBase.replace(/\.md$/, '').replace(/\//g, ':');
    items.push({
      name: data.name || invoke,
      invoke,
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({
        'commande': invoke,
        'outils autorisés': data['allowed-tools'],
        'catégorie': data.category,
        'tags': Array.isArray(data.tags) ? data.tags.join(', ') : data.tags,
      }),
      links: findLinks(body),
      content: clip(body),
    });
  });
  return items;
}

function scanAgents({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'agents');
  if (!isDir(base)) return [];
  const items = [];
  for (const f of listDir(base)) {
    if (!f.endsWith('.md')) continue;
    const file = path.join(base, f);
    const { data, body } = parseFrontmatter(read(file));
    items.push({
      name: data.name || f.replace(/\.md$/, ''),
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'modèle': data.model, 'outils': data.tools }),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanRules({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'rules');
  if (!isDir(base)) return [];
  const items = [];
  for (const f of listDir(base)) {
    if (!f.endsWith('.md')) continue;
    const file = path.join(base, f);
    const body = read(file);
    const hs = headings(body);
    items.push({
      name: firstHeading(body) || f.replace(/\.md$/, ''),
      description: firstParagraph(body) || 'Règle de projet (convention).',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'sections': hs.length }),
      outline: hs.slice(1),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanMemory({ projectRoot }) {
  const items = [];
  const file = path.join(projectRoot, 'CLAUDE.md');
  if (isFile(file)) {
    const body = read(file);
    const hs = headings(body, 30);
    items.push({
      name: 'CLAUDE.md',
      description: firstParagraph(body) || 'Instructions projet chargées à chaque session.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'sections': hs.length }),
      outline: hs,
      links: [],
      content: clip(body),
    });
  }
  return items;
}

function scanHooks({ claudeDir, projectRoot }) {
  const items = [];
  for (const f of ['settings.json', 'settings.local.json']) {
    const file = path.join(claudeDir, f);
    if (!isFile(file)) continue;
    let json = null;
    try { json = JSON.parse(read(file)); } catch { /* JSON invalide */ }
    const hookEvents = json && json.hooks ? Object.keys(json.hooks) : [];
    const permAllow = json && json.permissions && json.permissions.allow ? json.permissions.allow.length : 0;
    items.push({
      name: f,
      description: json
        ? (hookEvents.length ? ('Hooks: ' + hookEvents.join(', ') + '. ') : 'Aucun hook. ') +
          (permAllow ? (permAllow + ' permission(s) autorisée(s).') : '')
        : 'Fichier de réglages illisible (JSON invalide).',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'événements hooks': hookEvents.join(', ') || null, 'permissions allow': permAllow || null }),
      links: [],
      content: clip('```json\n' + (json ? JSON.stringify(json, null, 2) : read(file)) + '\n```'),
    });
  }
  return items;
}