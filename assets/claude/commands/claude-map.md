---
name: "Claude Map"
description: Génère une carte HTML autoportante (arbre, histogramme, graphe relationnel Réseau/MCD, fiches détaillées) du dossier .claude d'un projet.
allowed-tools: Bash(node:*)
category: Outils
tags: [documentation, visualisation, portable]
---

# /claude-map — Cartographier un dossier `.claude/`

Génère une **page HTML autoportante** décrivant les skills, commandes, agents, règles,
mémoire (CLAUDE.md) et réglages (hooks/permissions) d'un projet : histogramme, **graphe
relationnel** (vues **Réseau** et **MCD**), recherche, filtres, et fiches avec **contenu
complet au clic**. Aucune connexion requise. Fonctionne sur **n'importe quel** projet.

## Ce que tu dois faire

1. Déterminer la cible depuis `$ARGUMENTS` (vide → projet courant `.` ; sinon un chemin
   de projet ou un `.claude/` direct).
2. Lancer le générateur vendoré :

   ```bash
   node .claude/tools/claude-map.mjs $ARGUMENTS
   ```

   Ajouter `--open` pour ouvrir le rapport dans le navigateur, `-o chemin.html` pour
   choisir la sortie. Si `$ARGUMENTS` est vide : `node .claude/tools/claude-map.mjs`.

3. Rapporter le **chemin du rapport** et les **compteurs** affichés par le script.
4. Suggérer d'ajouter `claude-map.report.html` au `.gitignore` (artefact régénérable).

## Exemples

- `/claude-map` — projet courant · `/claude-map --open` — + ouverture navigateur
- `/claude-map ../autre-projet` · `/claude-map ~/.claude`