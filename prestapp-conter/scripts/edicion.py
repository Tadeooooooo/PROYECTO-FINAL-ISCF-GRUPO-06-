"""Lista de edición del aftermovie "Premios ContER" (1080x1920, 30 fps).

Cada corte cae sobre un golpe del tema: "Disco High" de UltraCat (129 BPM, CC BY 3.0), desde el segundo 27,061.
Clip: (video, segundo de entrada, golpes que dura, velocidad, zoom, centro x, centro y, transición de entrada)
  velocidad 0.5 = cámara lenta real (los originales están a 60 fps).   zoom 1 = cuadro completo.
"""
FPS = 30
GOLPE = 0.4650746          # segundos por golpe
CANCION_INICIO = 27.061    # segundo del tema en el que arranca el video

TITULO = [
    ("1542", 12.35, 2, .8, 1.25, .60, .47, "corte"),
    ("1530", 32.05, 2, .8, 1.30, .58, .45, "corte"),
    ("1531", 10.95, 2, .8, 1.35, .72, .40, "corte"),
    ("1575", 40.80, 2, .8, 1.30, .42, .42, "corte"),
]
STAND = [
    ("1490", 0.55, 3, 1., 1.15, .50, .52, "zoom"),
    ("1486", 0.85, 3, .8, 1.25, .50, .55, "corte"),
    ("1491", 1.50, 2, 1.2, 1.00, .50, .50, "barrido"),
    ("1493", 4.35, 2, .8, 1.10, .50, .50, "corte"),
    ("1498", 0.75, 3, .8, 1.55, .58, .56, "corte"),
    ("1498", 2.35, 3, .7, 1.40, .55, .55, "corte"),
]
AMBIENTE = [
    ("1518", 3.05, 3, 1., 1.00, .50, .50, "barrido"),
    ("1518", 5.60, 4, 1., 1.15, .50, .55, "corte"),
    ("1550", 3.60, 3, 1., 1.30, .50, .58, "corte"),
    ("1577", 0.30, 3, 1., 1.35, .50, .60, "corte"),
    ("1589", 3.50, 3, 1., 1.45, .50, .60, "corte"),
]
RULETA = [
    ("1530", 17.05, 2, 1., 1.25, .50, .48, "giro"),
    ("1541", 0.85, 2, 1., 1.25, .50, .40, "corte"),
    ("1543", 0.95, 2, 1., 1.20, .50, .42, "corte"),
    ("1538", 2.10, 2, 1., 1.75, .45, .29, "corte"),
    ("1531", 2.00, 2, 1., 1.30, .48, .48, "corte"),
    ("1594", 150.95, 2, 1., 1.25, .50, .52, "corte"),
    ("1529", 9.90, 2, 1., 1.30, .55, .52, "zoom"),
    ("1529", 11.25, 3, .75, 1.20, .55, .55, "corte"),
    ("1535", 2.25, 2, .8, 1.40, .55, .40, "corte"),
    ("1541", 9.40, 3, .8, 1.30, .60, .36, "corte"),
    ("1531", 11.90, 2, .9, 1.20, .55, .42, "corte"),
    ("1542", 13.75, 3, .7, 1.40, .62, .40, "zoom"),
    ("1584", 22.10, 2, .7, 1.45, .62, .36, "corte"),
    ("1543", 30.35, 3, .8, 1.15, .58, .42, "corte"),
]
ENTREVISTAS = [
    ("1536", 73.20, 2, 1., 1.45, .45, .52, "barrido"),
    ("1524", 9.90, 2, .8, 1.55, .38, .50, "corte"),
    ("1537", 56.00, 3, 1., 1.20, .50, .50, "corte"),
    ("1582", 48.60, 2, .8, 1.50, .66, .55, "corte"),
    ("1575", 39.10, 2, .8, 1.25, .50, .42, "corte"),
    ("1594", 111.20, 3, .7, 1.35, .55, .50, "zoom"),
    ("1537", 69.60, 2, .9, 1.45, .45, .50, "corte"),
    ("1582", 73.30, 3, .7, 1.30, .55, .52, "corte"),
    ("1536", 111.80, 2, 1., 1.30, .50, .50, "corte"),
    ("1537", 62.60, 3, .7, 1.55, .36, .48, "corte"),
]
CIERRE = [
    ("1530", 37.40, 2, .6, 1.00, .50, .50, "barrido"),
    ("foto1545", 0, 3, 1., 1.05, .50, .42, "corte"),
    ("foto1572", 0, 3, 1., 1.13, .50, .44, "corte"),
]
SECCIONES = [("titulo", TITULO), ("stand", STAND), ("ambiente", AMBIENTE), ("ruleta", RULETA),
             ("entrevistas", ENTREVISTAS), ("cierre", CIERRE)]
GOLPES_LOGO = 8


def armar():
    """Devuelve (clips con cuadro inicial y final, inicio de cada sección, cuadro del logo, total de cuadros)."""
    b, clips, inicio = 0, [], {}
    cuadro = lambda g: round(g * GOLPE * FPS)
    for nombre, lista in SECCIONES:
        inicio[nombre] = cuadro(b)
        for c in lista:
            clips.append(dict(sec=nombre, src=c[0], en=c[1], vel=c[3], z=c[4], cx=c[5], cy=c[6], tr=c[7],
                              f0=cuadro(b), f1=cuadro(b + c[2])))
            b += c[2]
    return clips, inicio, cuadro(b), cuadro(b + GOLPES_LOGO)


if __name__ == "__main__":
    clips, ini, logo, total = armar()
    print(ini, "logo", logo, "total", total, f"{total/FPS:.2f}s", len(clips), "clips",
          "min/max s", min((c['f1']-c['f0'])/FPS for c in clips), max((c['f1']-c['f0'])/FPS for c in clips))
