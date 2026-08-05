# claude-map

**Cartographie n'importe quel dossier `.claude/` en une page HTML autoportante** :
arbre du dossier, histogramme de répartition, **graphe relationnel interactif**,
recherche et filtres, fiches lisibles par tout profil.

> Mono-fichier · **zéro dépendance** · **zéro appel réseau** · **zéro télémétrie** ·
> sortie **déterministe** · fonctionne sur *tout* projet possédant un `.claude/`.

## Aperçu

![Aperçu d'un rapport claude-map (thème sombre) : KPIs, histogramme, graphe relationnel et fiches](docs/preview.png)

<sub>Rapport généré sur un projet de démonstration — vue « Réseau » du graphe
relationnel, histogramme par catégorie et début des fiches. Le rapport réel est
interactif (zoom, vue MCD, recherche, contenu complet au clic).</sub>

---

## Ce que produit l'outil

| Section | Contenu |
|---|---|
| 📊 **Histogramme** | nombre d'éléments par catégorie (skills / commandes / agents / règles / mémoire / réglages) |
| 🕸️ **Graphe relationnel** | liens **réels** : références Markdown entre fichiers, `[[wiki]]`, et outils `allowed-tools`. Deux vues : **Réseau** et **MCD** (style Merise : entités + associations + cardinalités). Disposition **figée** ; **zoom** (molette), **déplacement**, **Ajuster** et **plein écran** ; **infobulle** au survol (nom complet + chemin) |
| 🔎 **Recherche + filtres** | recherche plein-texte + filtres par catégorie |
| 📝 **Fiches + détails** | une carte par élément (nom, description, chemin, méta) + bouton **« Détails »** ouvrant le **contenu complet** rendu en Markdown (titres, listes, code, tableaux) |
| 🌳 **Arbre** | arborescence repliable du dossier `.claude/` |

Thème clair/sombre. Éléments reconnus : `skills/*/SKILL.md`, `commands/**/*.md`,
`agents/*.md`, `rules/*.md`, `CLAUDE.md`, `settings*.json` (hooks & permissions).

### Vue MCD (style Merise)

Le graphe relationnel peut aussi s'afficher en **MCD** : chaque élément devient une
**entité** (en-tête coloré + attributs) et chaque lien une **association** portant son
**verbe** (« référence », « utilise ») et ses **cardinalités** (`0,n` / `0,1`) calculées
sur les liens réels. Disponible en thème sombre **et** clair :

| Thème sombre | Thème clair |
|:---:|:---:|
| ![Vue MCD — thème sombre](docs/preview-mcd.png) | ![Vue MCD — thème clair](docs/preview-mcd-light.png) |

<sub>Captures sur un projet de démonstration. Le rapport est interactif : bascule
Réseau ↔ MCD, zoom, déplacement, infobulle, et contenu complet au clic.</sub>

---

## Prérequis

**Node.js ≥ 16** — rien d'autre. Vérifie dans un terminal avec `node --version` ;
si la commande est inconnue, installe Node depuis [nodejs.org](https://nodejs.org)
puis rouvre le terminal. (Exceptions : l'extension VS Code sait s'exécuter sans Node
sur le PATH ; la CI utilise son propre Node.)

Un « rapport » = un **fichier HTML autoportant** (`claude-map.report.html`) que tu
ouvres dans un navigateur. Tu peux le partager tel quel : il fonctionne hors-ligne.

---

## Par où commencer ? (choisis selon ton besoin)

| Ton besoin / ton profil | Méthode | Aller à |
|---|---|---|
| « Je veux juste voir la carte, une fois » | **Essai immédiat** (`npx`) | [A](#a--essai-immédiat-sans-rien-installer) |
| « Je m'en sers souvent, sur plusieurs projets » | **CLI globale** | [B](#b--installer-la-commande-globale) |
| « Toute mon équipe doit l'avoir, sans rien installer » | **Vendoring** dans le repo | [C](#c--lintégrer-au-projet-vendoring) |
| « Je travaille dans **Claude Code** sur ce projet » | **Commande `/claude-map` + skill** | [D](#d--dans-claude-code-commande--skill) |
| « Je veux `/claude-map` dans **tous** mes projets » | **Plugin** | [D](#d--dans-claude-code-commande--skill) |
| « Je vis dans **VS Code** » | **Extension** | [E](#e--extension-vs-code) |
| « Générer la carte **automatiquement** » | **CI (GitHub/GitLab)** | [F](#f--automatiser-en-ci) |

> Dépôt : [github.com/GobinaMbale/claude-map](https://github.com/GobinaMbale/claude-map).
> Les commandes ci-dessous utilisent ce chemin.

---

## Utilisations détaillées (pas à pas)

### A — Essai immédiat (sans rien installer)

Pour voir la carte de ton projet en une commande. `npx` télécharge l'outil une fois,
puis l'exécute.

1. Ouvre un terminal **dans le dossier de ton projet** (celui qui contient `.claude/`).
2. Lance :
   ```bash
   npx github:GobinaMbale/claude-map . --open
   ```
3. Un fichier `claude-map.report.html` est créé et s'ouvre dans ton navigateur.

> Sans `--open`, le fichier est seulement créé (le terminal affiche son chemin).

### B — Installer la commande globale

Pour avoir la commande `claude-map` disponible partout, sans la re-télécharger.

1. Installe une fois :
   ```bash
   npm install -g github:GobinaMbale/claude-map
   ```
2. Va dans n'importe quel projet et lance :
   ```bash
   claude-map .          # carte du projet courant
   claude-map . --open   # + ouverture navigateur
   claude-map ~/.claude  # même ta config Claude globale
   ```
3. Pour mettre à jour plus tard : relance la commande d'installation de l'étape 1.
   Pour désinstaller : `npm uninstall -g claude-map`.

> Si le projet est un jour publié sur npm : `npm i -g claude-map` / `npx claude-map`.

### C — L'intégrer au projet (vendoring)

**Recommandé en équipe.** On dépose le **fichier autonome** dans ton projet ; il est
commité avec ton code, donc personne d'autre n'a rien à installer (juste Node).

1. Récupère l'outil et construis le fichier autonome :
   ```bash
   git clone https://github.com/GobinaMbale/claude-map
   cd claude-map
   npm run build         # génère bin/claude-map.mjs
   ```
2. Depuis le dépôt `claude-map`, lance le script d'installation en lui passant le
   chemin de **ton projet** :
   ```bash
   # macOS / Linux :
   bash install.sh /chemin/vers/ton-projet
   # Windows PowerShell :
   ./install.ps1 C:\chemin\vers\ton-projet
   ```
   Cela copie dans `ton-projet/.claude/` : l'outil (`tools/claude-map.mjs`), la
   slash-command (`commands/claude-map.md`) et la skill (`skills/claude-map/…`).
3. Dans ton projet, génère la carte :
   ```bash
   node .claude/tools/claude-map.mjs . --open
   ```
4. Ajoute `claude-map.report.html` à ton `.gitignore` (fichier régénérable), puis
   commite le dossier `.claude/` avec ton projet.

> Alternative sans script : copie simplement `bin/claude-map.mjs` (du dépôt) dans
> `ton-projet/.claude/tools/claude-map.mjs`. Un seul fichier suffit à l'exécuter.

### D — Dans Claude Code (commande + skill)

**Option 1 — par projet** (repose sur le vendoring **C**). Une fois `install.sh` passé,
Claude Code voit la commande et la skill. Dans Claude Code, sur ton projet :

1. Tape la slash-command :
   ```
   /claude-map
   /claude-map --open
   ```
2. Ou demande-le en langage naturel — la skill se déclenche :
   « montre-moi la carte du .claude » / « cartographie ce projet ».

**Option 2 — plugin** (dispo dans **tous** tes projets Claude Code, sans copier de
fichier). Dans Claude Code :

1. Ajoute le dépôt comme marketplace :
   ```
   /plugin marketplace add GobinaMbale/claude-map
   ```
2. Installe le plugin :
   ```
   /plugin install claude-map@claude-map
   ```
3. Utilise `/claude-map` dans n'importe quel projet.

### E — Extension VS Code

1. Construis le paquet. À la racine du dépôt `claude-map` :
   ```bash
   npm run build
   cd vscode-extension
   npm run package        # produit claude-map-vscode-0.1.0.vsix
   ```
2. Installe l'extension :
   ```bash
   code --install-extension claude-map-vscode-0.1.0.vsix
   ```
3. Ouvre ton projet dans VS Code, puis ouvre la palette (`Ctrl/Cmd+Shift+P`) et lance
   **« Claude Map: Générer la carte »**. Le rapport s'ouvre dans un onglet.

> Pour juste tester sans installer : ouvre le dossier `vscode-extension/` dans VS Code
> et appuie sur **F5** (fenêtre de développement d'extension), puis lance la commande.

### F — Automatiser en CI

Génère et publie la carte automatiquement (personne n'installe rien). Nécessite le
vendoring **C** (le fichier `.claude/tools/claude-map.mjs` présent dans ton repo).

**GitHub Actions :**
1. Copie [`ci/github-reusable.yml`](ci/github-reusable.yml) dans ton projet sous
   `.github/workflows/claude-map.yml`.
2. Commite et pousse. À chaque push touchant `.claude/` ou `CLAUDE.md`, la carte est
   générée et publiée en **artefact** (onglet *Actions* → run → *Artifacts* →
   `claude-map`).

**GitLab CI :** ajoute dans ton `.gitlab-ci.yml` : `include: [ local: ci/gitlab-include.yml ]`
(fichier fourni : [`ci/gitlab-include.yml`](ci/gitlab-include.yml)).

---

## Options de la commande

Toutes les méthodes acceptent les mêmes arguments :

| Argument | Effet |
|---|---|
| `[chemin]` | racine d'un projet **ou** un dossier `.claude/` direct (défaut : dossier courant `.`) |
| `-o fichier.html` | fichier de sortie (défaut `<cible>/claude-map.report.html`) |
| `--open` | ouvrir le rapport dans le navigateur après génération |

Exemples : `claude-map ../autre-projet --open` · `claude-map . -o docs/claude.html`

---

## Usage entreprise (repo interne, sans install en commande)

Voir [SECURITY.md](SECURITY.md) et [ci/](ci/). Cinq schémas :

1. **Vendoring** — copier le seul `bin/claude-map.mjs` dans chaque dépôt (air-gap friendly).
2. **Registre npm privé** — publier `@acme/claude-map`, `npx @acme/claude-map`.
3. **Monorepo** — une copie partagée dans `tools/`, exposée via un script racine.
4. **CI-only** — un workflow réutilisable génère le rapport à chaque merge et le publie
   sur les Pages internes / Confluence ; les développeurs n'installent rien.
5. **Bootstrap** — `install.sh` / `install.ps1` déposent commande + skill + outil dans un projet cible.

Atouts pour la revue sécurité : mono-fichier auditable, aucune dépendance tierce,
aucun appel réseau, aucune télémétrie, rapport HTML **offline**, sortie reproductible.

Pour le vendoring, copiez le **fichier autonome** [`bin/claude-map.mjs`](bin/claude-map.mjs)
(produit par `npm run build`) : c'est un seul `.mjs`, sans `import` externe.

---

## Architecture & développement

Le code est écrit en **modules à responsabilité unique** (`src/`), puis **bundlé** en un
**fichier autonome** (`bin/claude-map.mjs`) pour la distribution — on garde le confort du
multi-fichiers *et* la portabilité du mono-fichier.

```
claude-map/
├── src/                      # SOURCE (dev, multi-fichiers)
│   ├── claude-map.mjs         # entrée : args CLI, résolution de chemins, orchestration
│   └── lib/
│       ├── util.mjs           # helpers purs : FS, frontmatter, extraction Markdown
│       ├── scan.mjs           # extraction par catégorie (skills/commands/…)
│       ├── graph.mjs          # relations : nœuds + arêtes (ref / tool)
│       ├── model.mjs          # assemblage du modèle : catégories + arbre + graphe
│       ├── render.mjs         # templating HTML + inline des assets
│       └── assets/
│           ├── styles.css     # tout le CSS
│           └── app.js         # tout le JS navigateur (vues, MCD, modale, zoom…)
├── build.mjs                 # bundler zéro-dépendance : src/ → bin/claude-map.mjs
└── bin/claude-map.mjs        # FICHIER AUTONOME distribué (généré — ne pas éditer)
```

```bash
npm run dev      # exécuter la source multi-fichiers (node src/claude-map.mjs . --open)
npm run build    # régénérer bin/claude-map.mjs depuis src/
npm start        # exécuter le fichier autonome buildé
```

> `bin/claude-map.mjs` est **généré** : modifiez `src/`, puis `npm run build`
> (lancé aussi automatiquement à `npm publish` via `prepublishOnly`).

---

## Licence

MIT — voir [LICENSE](LICENSE).