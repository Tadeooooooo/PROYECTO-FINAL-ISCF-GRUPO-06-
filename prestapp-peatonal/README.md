# Peatonal · Navidad (capa de textos)

Subtítulos, carteles de preguntas y contador "Grinch vs. Papá Noel" para el video de preguntas en la peatonal.
No se edita el video: la capa se renderiza transparente con Remotion y se compone encima del original con ffmpeg,
respetando cortes, tiempos, resolución (1080x1920) y audio (se copia sin tocar).

- Textos y tiempos: `src/guion.ts` (segundos del video original).
- Diseño de la capa: `src/Capa.tsx`.
- Cuadros de revisión: `NAVEGADOR=<chrome> node scripts/stills.mjs 2.5 30 44.7`
- Video final: `ORIGINAL=<video.mov> NAVEGADOR=<chrome> bash scripts/componer.sh` → `out/Peatonal_Navidad_Prestapp.mp4`

`node_modules` es un enlace al de `../prestapp-ventas` (mismas versiones de Remotion); con `npm install` también funciona.
El video original no se sube al repositorio.
