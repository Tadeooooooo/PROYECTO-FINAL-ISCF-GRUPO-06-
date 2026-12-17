#!/usr/bin/env bash
# 1) Renderiza la capa transparente (subtítulos, preguntas y contador) con Remotion.
# 2) La compone ENCIMA del video original con ffmpeg: se respetan los cuadros y tiempos originales
#    (-fps_mode passthrough), la resolución (1080x1920) y el audio se copia tal cual (-c:a copy).
# Uso: ORIGINAL=<ruta al .mov> NAVEGADOR=<chrome> bash scripts/componer.sh
# (SOLO_COMPONER=1 reutiliza out/capa.webm ya renderizada)
set -euo pipefail
: "${ORIGINAL:?Falta ORIGINAL (ruta al video de la peatonal)}"
SALIDA="${SALIDA:-out/Peatonal_Navidad_Prestapp.mp4}"
mkdir -p out
[ -n "${SOLO_COMPONER:-}" ] || npx remotion render Capa out/capa.webm --codec=vp9 --pixel-format=yuva420p --image-format=png --crf=10 ${NAVEGADOR:+--browser-executable="$NAVEGADOR"}
ffmpeg -y -v error -stats -i "$ORIGINAL" -c:v libvpx-vp9 -i out/capa.webm \
  -filter_complex "[0:v][1:v]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:a copy \
  -c:v libx264 -preset slow -crf 16 -profile:v high -fps_mode passthrough \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart \
  "$SALIDA"
echo "listo: $SALIDA"
