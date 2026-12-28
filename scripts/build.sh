#!/usr/bin/env bash
# Build the MoonBit core to JS and place it into the extension + verify.
set -euo pipefail
if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  echo "usage: bash scripts/build.sh   # check + test + build MoonBit core into extension/"
  exit 0
fi
cd "$(dirname "$0")/.."
export PATH="$HOME/.moon/bin:$PATH"
moon check --target js
moon test --target js
moon build --target js --release
cp _build/js/release/build/core/core.js extension/core.js
echo "core.js -> extension/core.js ($(wc -c < extension/core.js) bytes)"
node --check extension/background.js
node --check extension/sidepanel.js
node --check extension/content.js
node --check bridge/server.mjs
node -e "JSON.parse(require('fs').readFileSync('extension/manifest.json','utf8')); console.log('manifest.json OK')"
