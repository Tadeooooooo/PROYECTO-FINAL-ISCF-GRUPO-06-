"""Subtítulos como en el video de la peatonal: blanco con borde negro y la palabra que se dice en verde."""
import os, io, numpy as np
from PIL import Image, ImageDraw, ImageFont
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TTF = os.path.join(RAIZ, "public/fonts/PlusJakartaSans-800.ttf")
VERDE, CENTRO, ANCHO = (78, 193, 72), 1400, 940
F = ImageFont.truetype(TTF, 66)

def bloque(palabras, activa):
    esp = F.getlength(" ") * 1.4
    tot = sum(F.getlength(w) for w in palabras) + esp * (len(palabras) - 1)
    L = [(i, w, F.getlength(w)) for i, w in enumerate(palabras)]; an = lambda q: sum(l for _, _, l in q) + esp * (len(q) - 1)
    lin = [L] if tot <= ANCHO else min(([L[:k], L[k:]] for k in range(1, len(L))), key=lambda q: max(map(an, q)))     # dos líneas parejas
    AL = 78; H = AL * len(lin) + 60; im = Image.new("RGBA", (1080, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for paso in (0, 1):
        for n, L in enumerate(lin):
            x = 540 - (sum(l for _, _, l in L) + esp * (len(L) - 1)) / 2; y = 30 + n * AL
            for i, w, l in L:
                if paso == 0: d.text((x, y), w, font=F, fill=(0, 0, 0, 255), stroke_width=10, stroke_fill=(0, 0, 0, 255))
                else: d.text((x, y), w, font=F, fill=(VERDE if i == activa and len(palabras) > 1 else (255, 255, 255)) + (255,))
                x += l + esp
    return np.array(im)[:, :, [2, 1, 0, 3]]
