# install.ps1 — vendorise claude-map dans un projet cible (Windows / PowerShell).
# Copie le fichier autonome + la slash-command + la skill dans <cible>\.claude\.
#
# Usage : .\install.ps1 [chemin-projet-cible]   (défaut : dossier courant)

param([string]$Target = (Get-Location).Path)

$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Test-Path (Join-Path $Here 'bin/claude-map.mjs'))) {
  Write-Error "bin/claude-map.mjs introuvable. Lancez d'abord: npm run build"
  exit 1
}

$tools    = Join-Path $Target '.claude/tools'
$commands = Join-Path $Target '.claude/commands'
$skill    = Join-Path $Target '.claude/skills/claude-map'
New-Item -ItemType Directory -Force -Path $tools, $commands, $skill | Out-Null

Copy-Item (Join-Path $Here 'bin/claude-map.mjs')                       (Join-Path $tools 'claude-map.mjs') -Force
Copy-Item (Join-Path $Here 'assets/claude/commands/claude-map.md')     (Join-Path $commands 'claude-map.md') -Force
Copy-Item (Join-Path $Here 'assets/claude/skills/claude-map/SKILL.md') (Join-Path $skill 'SKILL.md') -Force

Write-Host "OK - claude-map vendorise dans : $Target\.claude\"
Write-Host "  - tools\claude-map.mjs       (outil autonome, zero dependance)"
Write-Host "  - commands\claude-map.md     (slash-command /claude-map)"
Write-Host "  - skills\claude-map\SKILL.md (skill auto-activee)"
Write-Host ""
Write-Host "Essayez :  node `"$Target\.claude\tools\claude-map.mjs`" . --open"
Write-Host "Pensez a ignorer 'claude-map.report.html' dans votre .gitignore."