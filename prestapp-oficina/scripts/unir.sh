#!/usr/bin/env bash
# Une los tramos (ya en calidad final, sin recomprimir), suma el cierre con el logo y el sonido.
# Uso: unir.sh <carpeta de tramos> <sonido.wav> <salida.mp4>
set -euo pipefail
cd "$(dirname "$0")/.."; T=$(realpath "$1"); rm -f "$T/cierre.mp4"
U=$(ls "$T"/[0-9]*.mp4 | tail -1); ffmpeg -nostdin -v error -y -sseof -0.2 -i "$U" -update 1 "$T/ultimo.png"
ffmpeg -nostdin -v error -y -loop 1 -framerate 30 -t 2.8 -i "$T/ultimo.png" -framerate 30 -i out/cierre/element-%02d.png \
  -filter_complex "[0:v][1:v]overlay=format=auto,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -frames:v 84 -r 30 -c:v libx264 -threads 1 -preset medium -profile:v high -crf 18 -g 30 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 "$T/cierre.mp4"
{ ls "$T"/[0-9]*.mp4; echo "$T/cierre.mp4"; } | sed "s/.*/file '&'/" > "$T/lista.txt"
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$T/lista.txt" -i "$2" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "$3"
