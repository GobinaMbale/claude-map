# Sécurité & revue interne

`claude-map` est conçu pour passer une revue sécurité d'entreprise **en quelques
minutes**. Cette page résume ce qu'il fait — et surtout ce qu'il **ne fait pas**.

## Garanties

| Propriété | Détail |
|---|---|
| **Zéro dépendance** | Le fichier distribué [`bin/claude-map.mjs`](bin/claude-map.mjs) n'importe que des modules **`node:` natifs** (`fs`, `path`, `url`, `child_process`). Aucune dépendance npm tierce → **aucune chaîne d'approvisionnement à auditer**. |
| **Zéro réseau** | Aucun `fetch`, aucune socket, aucun appel HTTP. L'outil lit des fichiers locaux et écrit un HTML local. |
| **Zéro télémétrie** | Aucune collecte, aucun envoi de données, aucun identifiant. |
| **Lecture seule** | L'outil **lit** le dossier `.claude/` (et `CLAUDE.md`) et **écrit un seul fichier** de sortie (`claude-map.report.html`, ou le chemin passé via `-o`). Il ne modifie ni ne supprime aucune source. |
| **Sortie déterministe** | Mêmes entrées → même HTML (hors horodatage `generatedAt`). Rejouable en CI. |
| **Rapport hors-ligne** | Le HTML généré est **autoportant** (CSS + JS inline, aucune ressource externe, aucune requête). Il s'ouvre dans un navigateur sans connexion. |
| **Auditabilité** | Le fichier autonome fait ~60 Ko. La source lisible vit dans [`src/`](src/) (modules à responsabilité unique) et se re-bundle avec `npm run build`. |

## Ce que l'outil lit

- `.claude/skills/*/SKILL.md`, `.claude/commands/**/*.md`, `.claude/agents/*.md`,
  `.claude/rules/*.md`, `.claude/settings*.json`
- `CLAUDE.md` à la racine du projet

Le **contenu complet** de ces fichiers est inclus dans le HTML (vue « Détails »).
⚠️ Traitez donc le rapport avec la **même confidentialité** que votre dossier `.claude/` :
s'il contient des informations sensibles, ne publiez pas le HTML sur un espace public.

## Ce que l'outil n'écrit pas

- Aucun fichier hors du chemin de sortie choisi.
- Aucun cache, aucun fichier temporaire caché, aucune variable d'environnement modifiée.

## Recommandation de déploiement interne

Pour un contexte air-gap ou une revue stricte : **vendorez le seul fichier**
[`bin/claude-map.mjs`](bin/claude-map.mjs) dans vos dépôts (voir `install.sh` /
`install.ps1`), ou publiez-le sur votre **registre npm privé**. Aucune connexion
Internet n'est requise à l'exécution.

## Signalement

Pour signaler une vulnérabilité, ouvrez une issue privée sur le dépôt interne
(ou contactez le mainteneur). Merci de ne pas divulguer publiquement avant correctif.