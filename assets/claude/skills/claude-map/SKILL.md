---
name: claude-map
description: Cartographier un dossier .claude/ en une page HTML autoportante (arbre, histogramme, graphe relationnel Réseau/MCD, fiches détaillées). Utiliser quand l'utilisateur veut visualiser, cartographier, inspecter ou documenter les skills / commandes / agents / règles / mémoire / réglages d'un projet. Déclencheurs : « carte du .claude », « visualiser mes skills », « cartographier le projet », « schéma relationnel des commandes », « MCD du .claude ».
---

# Skill : claude-map

Aide à **visualiser** le contenu d'un dossier `.claude/` sous forme de page HTML
autoportante (zéro dépendance, zéro réseau) : histogramme par catégorie, **graphe
relationnel** (vues Réseau et MCD/Merise), recherche, filtres et fiches avec le
**contenu complet** de chaque élément.

## Quand l'utiliser
- L'utilisateur veut **voir / comprendre / documenter** la configuration `.claude/`
  d'un projet (skills, commandes, agents, règles, CLAUDE.md, réglages).
- Il demande un **schéma**, une **carte**, un **graphe relationnel** ou un **MCD**
  de ces éléments.

## Comment procéder
1. Localiser le script (dans l'ordre) :
   - `.claude/tools/claude-map.mjs` (vendoré dans le projet), sinon
   - `${CLAUDE_PLUGIN_ROOT}/bin/claude-map.mjs` (si installé comme plugin).
2. L'exécuter sur la cible voulue (projet courant par défaut) :
   ```bash
   node .claude/tools/claude-map.mjs . --open
   ```
   Options : `[chemin]` (projet ou `.claude/` direct), `-o sortie.html`, `--open`.
3. Rapporter le chemin du rapport et les compteurs. Suggérer d'ignorer
   `claude-map.report.html` dans git (artefact régénérable).

> Le rapport HTML est **autoportant** : partageable tel quel, ouvrable hors-ligne.