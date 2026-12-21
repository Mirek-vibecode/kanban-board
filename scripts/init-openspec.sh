#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v openspec >/dev/null || { echo 'OpenSpec CLI missing. Rebuild Codespace or install CLI.'; exit 1; }
echo 'Initializing project-scoped OpenSpec skills for GitHub Copilot.'
echo 'Note: OpenSpec may refresh generated skill files. Keep your own skills outside generated OpenSpec paths.'
openspec init --tools github-copilot --scope project .
openspec --version
