# Entrevistas en la oficina

Montaje de 12 clips sueltos (1080x1920, 30 fps) en dos versiones: completa y corta (menos de 3 minutos).

- `scripts/guion.py`: **acá se edita todo.** Lo que se dice, palabra por palabra: `[corchetes]` se corta, `{llaves}` se corta solo en la corta, `/` separa subtítulos, `<R a b v>` es cámara rápida.
- `scripts/montaje.py`: ubica cada palabra en el audio (posteriores CTC de `jonatasgrosman/wav2vec2-large-xlsr-53-spanish`) y calcula cortes y tiempos de subtítulos.
- `scripts/tapar.py`: sigue cheques, contratos y pantallas con datos para desenfocarlos (clips 1702, 1708 y 1716).
- `scripts/render.py` + `subtitulos.py`: imagen de cada tramo, color parejo y subtítulos.
- `scripts/sonido.py`: voces parejas, música solo en la cámara rápida y el cierre.
- `src/Cierre.tsx` (Remotion): cierre con el logo → `out/cierre/`.
- `scripts/unir.sh`: une todo.

Los originales, la música y los videos no se suben al repo.
Tema: "Skipping in the No Standing Zone", Peter Gresser (CC0, no requiere crédito).
