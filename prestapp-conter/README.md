# Aftermovie · Premios ContER (Paraná, 23 de diciembre)

Vertical 1080x1920, 30 fps, 52 s. Los videos originales y el tema no se suben al repositorio.

1. `scripts/edicion.py`: lista de edición. Cada clip con su video, segundo de entrada, duración en golpes, velocidad y encuadre.
2. `scripts/render_clips.py <originales> <lista.txt> <salida> 1920`: recorta, iguala el color y aplica cámara lenta y transiciones.
   `lista.txt` tiene una línea por archivo: `1486 nombre-del-archivo.mov`.
3. `NAVEGADOR=<chrome> bash scripts/textos.sh`: textos y cierre (Remotion, `src/Textos.tsx` y `src/guion.ts`).
4. `scripts/unir.py <salida> <tema.mp3> out/Aftermovie_Premios_ContER.mp4 1920 17 slow` (con `-` en vez del tema sale sin música).

**Música:** "Disco High" de UltraCat, 129 BPM, licencia CC BY 3.0 (uso comercial con crédito al artista).
http://freemusicarchive.org/music/UltraCat/Disco_High/ultracat_-_01_-_disco_high
Empieza en el segundo 27,06 del tema.
