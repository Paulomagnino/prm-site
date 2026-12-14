#!/usr/bin/env bash
# Uso: scripts/build.sh producao   -> dist/ para a raiz de engenhariaprm.com
#      scripts/build.sh previa     -> dist/ para engenhariaprm.com/previa-prm/ (noindex)
set -euo pipefail
cd "$(dirname "$0")/.."
cp src/config.yaml /tmp/config.yaml.bak
trap 'cp /tmp/config.yaml.bak src/config.yaml' EXIT
if [ "${1:-producao}" = "previa" ]; then
  sed -i "s#^  base: '/'#  base: '/previa-prm/'#" src/config.yaml
  sed -i "0,/    index: true/s//    index: false/" src/config.yaml
fi
ASTRO_TELEMETRY_DISABLED=1 npx astro build
