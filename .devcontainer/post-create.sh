#!/usr/bin/env bash
set -euo pipefail
printf 'Java: '; java -version 2>&1 | head -n 1
printf 'Node: '; node --version
printf 'npm: '; npm --version
printf 'Maven: '; mvn -version | head -n 1
if ! command -v openspec >/dev/null 2>&1; then
  npm install --global @fission-ai/openspec@latest
fi
printf 'OpenSpec: '; openspec --version
printf '\nOpenSpec is installed. Run: bash scripts/init-openspec.sh\n'
