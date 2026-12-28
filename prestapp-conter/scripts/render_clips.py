"""Renderiza cada clip por separado (recorte, velocidad, color y transiciones). Los originales solo se leen.
Uso: render_clips.py <carpeta_originales> <lista.txt> <salida> <alto 960|1920> [indices...]"""
import sys, os, subprocess, math, numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from edicion import armar, FPS
U, LISTA, OUT, H = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]); W = H * 9 // 16
F = {l.split()[0]: os.path.join(U, l.split()[1]) for l in open(LISTA) if l.strip()}
cv2.setNumThreads(1)

def leer(c, n):
    if c["src"].startswith("foto"):
        im = cv2.imread(F[c["src"]]); return [im] * n
    esc = "scale=1440:2560:flags=area," if c["src"] in ("1486", "1490", "1577") and H > 1000 else ("scale=720:1280:flags=area," if c["src"] in ("1486", "1490", "1577") else "")
    sw, sh = (1440, 2560) if esc.startswith("scale=1440") else (720, 1280)
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-threads", "1", "-ss", f"{c['en']:.3f}", "-t", f"{n/FPS*c['vel']+.4:.3f}", "-i", F[c["src"]],
           "-an", "-vf", f"setpts=(PTS-STARTPTS)/{c['vel']},fps={FPS},{esc}format=bgr24", "-frames:v", str(n), "-f", "rawvideo", "-"]
    d = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.uint8).reshape(-1, sh, sw, 3)
    fr = [d[i] for i in range(len(d))]
    assert fr, c
    if len(fr) < n: print("AVISO faltan cuadros", c["src"], c["en"], len(fr), n)
    return fr + [fr[-1]] * (n - len(fr))

def grado(fr, foto=False):
    """Color parejo: lleva la luz media de cada toma a un valor común, corrige apenas el tinte y suma contraste suave."""
    m = cv2.resize(fr[len(fr)//2], (180, 320), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    lum = m @ np.array([.114, .587, .299], np.float32)
    med = float(np.clip(lum.mean(), .05, .9)); obj = .43 if med > .33 or foto else .36
    gam = float(np.clip(math.log(obj) / math.log(med), .62 if foto else .74, 1.18))
    med_c = m.reshape(-1, 3).mean(0); wb = (med_c.mean() / med_c) ** .28
    x = np.arange(256, dtype=np.float32) / 255
    lut = np.zeros((256, 1, 3), np.uint8)
    for k in range(3):
        y = np.clip(x * wb[k], 0, 1) ** gam
        y = y + .16 * (y * y * (3 - 2 * y) - y) * 1.6                     # curva en S suave
        y = y + (.012 if k == 0 else 0) * (1 - y) ** 3                   # sombras apenas azuladas
        lut[:, 0, k] = np.clip(y * 255, 0, 255)
    return lut

def saturar(im, s=1.12):
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    return cv2.addWeighted(im, s, cv2.cvtColor(g, cv2.COLOR_GRAY2BGR), 1 - s, 0)

def warp(im, z, cx, cy, dx=0., dy=0., ang=0.):
    h, w = im.shape[:2]; base = max(W / w, H / h); k = base * z
    vw, vh = W / k, H / k
    cx = min(max(cx * w, vw / 2), w - vw / 2); cy = min(max(cy * h, vh / 2), h - vh / 2)
    a = math.radians(ang); co, si = math.cos(a) * k, math.sin(a) * k
    M = np.array([[co, -si, W/2 + dx*W - co*cx + si*cy], [si, co, H/2 + dy*H - si*cx - co*cy]], np.float32)
    return cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)

def mezcla(im, ps):
    ac = np.zeros((H, W, 3), np.float32)
    for p in ps: ac += warp(im, *p)
    return (ac / len(ps)).astype(np.uint8)

ease = lambda t: 1 - (1 - t) ** 3
def uno(i):
    clips = armar()[0]; c = clips[i]; n = c["f1"] - c["f0"]; sale = clips[i+1]["tr"] if i + 1 < len(clips) else "zoom"
    fr = leer(c, n); foto = c["src"].startswith("foto"); lut = grado(fr, foto)
    p = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-threads", "1", "-preset", "veryfast", "-crf", "10", "-g", "15",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", f"{OUT}/{i:02d}.mp4"], stdin=subprocess.PIPE)
    E, S = 6, 4      # cuadros de entrada y salida de las transiciones
    NS = 11 if H > 1000 else 7
    for k in range(n):
        im = cv2.LUT(fr[k], lut); u = k / max(1, n - 1)
        z = c["z"] * (1 + (.05 if foto else .035) * u + .05 * (1 - ease(min(1, k / 7))))   # golpe de zoom al entrar + empuje lento
        ps = None
        if k < E and c["tr"] != "corte":
            q = [ease((k + s / NS) / E) for s in range(NS)]
            if c["tr"] == "barrido": ps = [(z, c["cx"], c["cy"], .9 * (1 - t), 0, 0) for t in q]
            if c["tr"] == "zoom":    ps = [(z * (1 + .55 * (1 - t)), c["cx"], c["cy"], 0, 0, 0) for t in q]
            if c["tr"] == "giro":    ps = [(z * (1 + .35 * (1 - t)), c["cx"], c["cy"], 0, 0, -75 * (1 - t)) for t in q]
        elif k >= n - S and sale != "corte":
            q = [((k - (n - S) + s / NS) / S) ** 2 for s in range(NS)]
            if sale == "barrido": ps = [(z, c["cx"], c["cy"], -.8 * t, 0, 0) for t in q]
            if sale == "zoom":    ps = [(z * (1 + .6 * t), c["cx"], c["cy"], 0, 0, 0) for t in q]
            if sale == "giro":    ps = [(z * (1 + .35 * t), c["cx"], c["cy"], 0, 0, 60 * t) for t in q]
        o = mezcla(im, ps) if ps else warp(im, z, c["cx"], c["cy"])
        if not ps and H > 1000:
            o = cv2.addWeighted(o, 1.35, cv2.GaussianBlur(o, (0, 0), 1.6), -.35, 0)
        p.stdin.write(saturar(o).tobytes())
    p.stdin.close(); p.wait(); return i

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True); ids = [int(a) for a in sys.argv[5:]] or range(len(armar()[0]))
    with ProcessPoolExecutor(4) as ex:
        for i in ex.map(uno, ids): pass
    print("ok", len(list(ids)))
