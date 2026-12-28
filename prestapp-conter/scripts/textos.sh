#!/usr/bin/env bash
# Renderiza solo los tramos con texto, como PNG transparentes → out/textos/
set -euo pipefail
cd "$(dirname "$0")/.."; rm -rf out/textos build; mkdir -p out/textos
npx remotion bundle src/index.ts --out-dir=build --log=error
for r in 0-115 114-164 338-388 562-618 1009-1061 1409-1562; do
  npx remotion render build Textos "out/textos/$r" --sequence --image-format=png --frames="$r" --concurrency=4 --log=error ${NAVEGADOR:+--browser-executable="$NAVEGADOR"}
done
ls out/textos/*/ | grep -c png
