# Claude Map — extension VS Code

Cartographie le dossier `.claude/` du workspace en une page HTML autoportante
(arbre, histogramme, **graphe relationnel** vues Réseau/MCD, fiches détaillées),
affichée directement dans une **webview**. Zéro dépendance, zéro réseau.

## Utilisation

1. Ouvrir un dossier/projet dans VS Code.
2. Palette de commandes (`Ctrl/Cmd+Shift+P`) → **« Claude Map: Générer la carte »**.
3. Le rapport s'ouvre dans un onglet webview.

L'extension exécute le fichier autonome embarqué [`media/claude-map.mjs`](media/claude-map.mjs)
via l'exécutable de VS Code en mode Node (`ELECTRON_RUN_AS_NODE`) — **aucun Node requis
sur le PATH**.

## Développement / packaging

Le binaire embarqué provient du build du dépôt racine : `npm run build` (à la racine)
copie `bin/claude-map.mjs` vers `vscode-extension/media/claude-map.mjs`.

```bash
# à la racine du dépôt claude-map
npm run build

# dans vscode-extension/
npm run package        # produit un .vsix (via @vscode/vsce)
# puis, pour installer localement :
#   code --install-extension claude-map-vscode-0.1.0.vsix
```

Pour tester sans packager : ouvrir `vscode-extension/` dans VS Code et lancer **F5**
(Extension Development Host), puis exécuter la commande.