// extension.js — commande « Claude Map: Générer la carte ».
// Exécute le fichier autonome embarqué (media/claude-map.mjs) sur le workspace,
// puis affiche le rapport HTML autoportant dans une webview.
//
// Aucune dépendance externe : utilise l'exécutable de VS Code en mode Node
// (ELECTRON_RUN_AS_NODE) pour lancer le script — pas besoin de Node sur le PATH.

const vscode = require('vscode');
const cp = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function activate(context) {
  const disposable = vscode.commands.registerCommand('claudeMap.generate', () => {
    const folders = vscode.workspace.workspaceFolders;
    if (!folders || !folders.length) {
      vscode.window.showErrorMessage('Claude Map : ouvrez d\'abord un dossier / workspace.');
      return;
    }
    const target = folders[0].uri.fsPath;
    const script = context.asAbsolutePath(path.join('media', 'claude-map.mjs'));
    const outPath = path.join(os.tmpdir(), 'claude-map.' + Date.now() + '.html');

    vscode.window.withProgress(
      { location: vscode.ProgressLocation.Notification, title: 'Claude Map : génération…' },
      () => new Promise((resolve) => {
        cp.execFile(
          process.execPath,
          [script, target, '-o', outPath],
          { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } },
          (err, stdout, stderr) => {
            if (err) {
              vscode.window.showErrorMessage('Claude Map : ' + (stderr || err.message));
              resolve();
              return;
            }
            showReport(outPath, stdout);
            resolve();
          }
        );
      })
    );
  });

  context.subscriptions.push(disposable);
}

function showReport(outPath, stdout) {
  let html;
  try {
    html = fs.readFileSync(outPath, 'utf8');
  } catch (e) {
    vscode.window.showErrorMessage('Claude Map : rapport introuvable (' + e.message + ').');
    return;
  }
  const panel = vscode.window.createWebviewPanel(
    'claudeMap',
    'Claude Map',
    vscode.ViewColumn.Active,
    { enableScripts: true, retainContextWhenHidden: true }
  );
  panel.webview.html = html;

  const summary = String(stdout || '').trim().split('\n').pop();
  if (summary) vscode.window.setStatusBarMessage('Claude Map · ' + summary, 6000);
}

function deactivate() {}

module.exports = { activate, deactivate };