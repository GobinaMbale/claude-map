---
name: claude-map
description: Cartographier un dossier .claude/ en une page HTML autoportante (arbre, histogramme, graphe relationnel Réseau/MCD, fiches détaillées). Utiliser quand l'utilisateur veut visualiser, cartographier, inspecter ou documenter les skills / commandes / agents / règles / mémoire / réglages d'un projet. Déclencheurs : « carte du .claude », « visualiser mes skills », « cartographier le projet », « schéma relationnel des commandes », « MCD du .claude ».
---

# Skill : claude-map (plugin)

Aide à **visualiser** un dossier `.claude/` sous forme de page HTML autoportante
(zéro dépendance, zéro réseau) : histogramme, graphe relationnel (Réseau et MCD/Merise),
recherche, filtres et fiches avec le **contenu complet** de chaque élément.

## Quand l'utiliser
- L'utilisateur veut **voir / comprendre / documenter** la configuration `.claude/`.
- Il demande une **carte**, un **schéma**, un **graphe relationnel** ou un **MCD**.

## Comment procéder
1. Exécuter le générateur embarqué par le plugin sur la cible voulue :
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/bin/claude-map.mjs" . --open
   ```
   Options : `[chemin]` (projet ou `.claude/` direct), `-o sortie.html`, `--open`.
2. Rapporter le chemin du rapport et les compteurs.

> Le rapport HTML est **autoportant** : partageable tel quel, ouvrable hors-ligne.