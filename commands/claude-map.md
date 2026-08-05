---
name: "Claude Map"
description: Génère une carte HTML autoportante (arbre, histogramme, graphe relationnel Réseau/MCD, fiches détaillées) du dossier .claude d'un projet.
allowed-tools: Bash(node:*)
category: Outils
tags: [documentation, visualisation, portable]
---

# /claude-map — Cartographier un dossier `.claude/`

Commande fournie par le **plugin claude-map**. Génère une page HTML autoportante
décrivant skills, commandes, agents, règles, mémoire et réglages d'un projet :
histogramme, graphe relationnel (vues **Réseau** / **MCD**), recherche, filtres, et
fiches avec **contenu complet au clic**.

## Ce que tu dois faire

1. Déterminer la cible depuis `$ARGUMENTS` (vide → projet courant `.`).
2. Lancer le générateur embarqué par le plugin :

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/bin/claude-map.mjs" $ARGUMENTS
   ```

   Ajouter `--open` pour ouvrir le rapport, `-o chemin.html` pour choisir la sortie.
   Si `$ARGUMENTS` est vide : `node "${CLAUDE_PLUGIN_ROOT}/bin/claude-map.mjs" .`.

3. Rapporter le **chemin du rapport** et les **compteurs** affichés par le script.
4. Suggérer d'ajouter `claude-map.report.html` au `.gitignore`.