#!/usr/bin/env bash
# install.sh — vendorise claude-map dans un projet cible.
# Copie le fichier autonome + la slash-command + la skill dans <cible>/.claude/.
#
# Usage : ./install.sh [chemin-projet-cible]   (défaut : dossier courant)

set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
TARGET="${1:-$(pwd)}"

if [ ! -f "$HERE/bin/claude-map.mjs" ]; then
  echo "Erreur : bin/claude-map.mjs introuvable. Lancez d'abord: npm run build" >&2
  exit 1
fi

mkdir -p "$TARGET/.claude/tools" \
         "$TARGET/.claude/commands" \
         "$TARGET/.claude/skills/claude-map"

cp "$HERE/bin/claude-map.mjs"                         "$TARGET/.claude/tools/claude-map.mjs"
cp "$HERE/assets/claude/commands/claude-map.md"       "$TARGET/.claude/commands/claude-map.md"
cp "$HERE/assets/claude/skills/claude-map/SKILL.md"   "$TARGET/.claude/skills/claude-map/SKILL.md"

echo "✔ claude-map vendorisé dans : $TARGET/.claude/"
echo "  - tools/claude-map.mjs      (outil autonome, zéro dépendance)"
echo "  - commands/claude-map.md    (slash-command /claude-map)"
echo "  - skills/claude-map/SKILL.md (skill auto-activée)"
echo ""
echo "Essayez :  node \"$TARGET/.claude/tools/claude-map.mjs\" . --open"
echo "Pensez à ignorer 'claude-map.report.html' dans votre .gitignore."