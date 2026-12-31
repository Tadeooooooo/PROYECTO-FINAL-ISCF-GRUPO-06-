"""Arma la imagen de cada tramo (recorte, color, desenfoque de datos, subtítulos). Los originales solo se leen.
Uso: render.py <lista.txt> <montaje.json> <carpeta tapar> <salida> [tramos...]"""
import sys, os, json, math, subprocess, numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from guion import FPS, ENCUADRE
from subtitulos import bloque, CENTRO
LISTA, MONT, TAP, OUT = sys.argv[1:5]; W, H = 1080, 1920; cv2.setNumThreads(1)
F = dict((l.split(None, 1)[0], l.split(None, 1)[1].strip()) for l in open(LISTA) if l.strip()); M = json.load(open(MONT)); SEG, SUBS = M["seg"], M["subs"]
MEZCLA = 4      # cámara rápida: promedia 4 cuadros para que el movimiento quede fluido

def leer(c, n, a, vel, mez=1):
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-threads", "1", "-ss", f"{a:.3f}", "-t", f"{n/FPS*vel+.5:.3f}", "-i", F[c], "-an",
        "-vf", f"setpts=(PTS-STARTPTS)/{vel},fps={FPS*mez},scale=720:1280,format=bgr24", "-frames:v", str(n * mez), "-f", "rawvideo", "-"], capture_output=True).stdout
    d = np.frombuffer(r, np.uint8).reshape(-1, 1280, 720, 3)
    if len(d) < n * mez: d = np.concatenate([d, np.repeat(d[-1:], n * mez - len(d), 0)])
    return d

_lut = {}
def grado(c):
    """Luz pareja entre clips: mismo ajuste para todo el clip, así no salta en cada corte."""
    if c in _lut: return _lut[c]
    s = [q for q in SEG if q["clip"] == c and q["tipo"] == "V"]; s = [s[len(s) * k // 4] for k in range(4)]
    m = np.stack([cv2.resize(leer(c, 1, q["a"], 1)[0], (90, 160), interpolation=cv2.INTER_AREA) for q in s]).astype(np.float32) / 255
    med = float((m @ np.array([.114, .587, .299], np.float32)).mean()); g = float(np.clip(math.log(.57) / math.log(med), .74, 1.0))
    mc = m.reshape(-1, 3).mean(0); wb = (mc.mean() / mc) ** .25; x = np.arange(256, dtype=np.float32) / 255; lut = np.zeros((256, 1, 3), np.uint8)
    for k in range(3):
        y = np.clip(x * wb[k], 0, 1) ** g; y = y + .13 * (y * y * (3 - 2 * y) - y); lut[:, 0, k] = np.clip(y * 255, 0, 255)
    _lut[c] = lut; return lut

def tapar(im, pol):
    m = np.zeros(im.shape[:2], np.uint8)
    for p in pol: cv2.fillPoly(m, [np.int32(p)], 255)
    ys, xs = np.nonzero(m)
    if not len(ys): return im
    y0, y1, x0, x1 = max(ys.min() - 40, 0), min(ys.max() + 40, 1280), max(xs.min() - 40, 0), min(xs.max() + 40, 720)
    z = im[y0:y1, x0:x1]; k = cv2.GaussianBlur(cv2.dilate(m[y0:y1, x0:x1], np.ones((9, 9))), (0, 0), 5)[..., None].astype(np.float32) / 255
    b = cv2.GaussianBlur(z, (0, 0), 11).astype(np.float32); im = im.copy(); im[y0:y1, x0:x1] = (z * (1 - k) + b * k).astype(np.uint8); return im

def encuadrar(im, z, cx, cy, dx=0.):
    k = 1.5 * z; vw, vh = 720 / z, 1280 / z
    x = min(max(cx * 720, vw / 2), 720 - vw / 2); y = min(max(cy * 1280, vh / 2), 1280 - vh / 2)
    return cv2.warpAffine(im, np.float32([[k, 0, 540 - k * x + dx * W], [0, k, 960 - k * y]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)

_b = {}
def subtitular(im, t, limite):
    for j, s in enumerate(SUBS):
        sig = SUBS[j + 1]["ini"] if j + 1 < len(SUBS) else 1e9; hasta = min(s["fin"] + .3, sig, max(limite, s["fin"]))
        if s["ini"] - .02 <= t < hasta: break
    else: return im
    act = max([i for i, (w, a) in enumerate(s["pal"]) if t >= a - .03] or [0])
    if (j, act) not in _b: _b[(j, act)] = bloque([w for w, _ in s["pal"]], act)
    b = _b[(j, act)]; e = min(1, max(0, (t - s["ini"] + .04) / .14)); e = 1 - (1 - e) ** 3
    if e < 1:
        q = .86 + .14 * e; h = b.shape[0]; b = cv2.warpAffine(b, np.float32([[q, 0, 540 * (1 - q)], [0, q, h / 2 * (1 - q)]]), (1080, h))
    y0 = CENTRO - b.shape[0] // 2; k = b[..., 3:].astype(np.float32) / 255 * min(1, .35 + e); z = im[y0:y0 + b.shape[0]]
    im[y0:y0 + b.shape[0]] = (z * (1 - k) + b[..., :3] * k).astype(np.uint8); return im

def zooms():
    """Golpe de zoom alternado en los cortes internos (tapa el salto); cada clip arranca en su encuadre base."""
    r = []; cerca = False
    for i, s in enumerate(SEG):
        p = SEG[i - 1] if i else None
        if p and s["tipo"] == "R" and s["vel"] < 1.5: pass                 # sigue la misma toma: mismo encuadre
        elif p is None or p["clip"] != s["clip"] or s["tipo"] == "R" or p["tipo"] == "R": cerca = False
        elif s["a"] - (p["a"] + p["n"] / FPS) > .12: cerca = not cerca
        r.append(1.09 if cerca else 1.0)
    return r
Z = zooms()

def uno(i):
    s = SEG[i]; n = s["n"]; c = s["clip"]; lut = grado(c); mez = MEZCLA if s["vel"] > 1.5 else 1
    d = leer(c, n, s["a"], s["vel"], mez); tp = os.path.join(TAP, c + ".json"); T = json.load(open(tp)) if os.path.exists(tp) else {}
    clave = "1698b" if c == "1698" and s["a"] > 43 else c; zb, cx, cy = ENCUADRE.get(clave, (1.0, .5, .45)); z = zb * Z[i]
    if s["tipo"] == "R" and c == "1698": cx = .5
    p = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-threads", "1", "-preset", "medium", "-profile:v", "high", "-crf", "18", "-g", "30",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", f"{OUT}/{i:03d}.mp4"], stdin=subprocess.PIPE)
    nuevo = i > 0 and SEG[i - 1]["clip"] != c; fin = (s["f0"] + n) / FPS; sig = SEG[i + 1] if i + 1 < len(SEG) else None
    if sig and sig["tipo"] == "V" and sig["clip"] == c: fin += .3
    for k in range(n):
        q = []
        for m in range(mez):
            im = d[k * mez + m]; t = s["a"] + (k + m / mez) / FPS * s["vel"]; j = str(int(round(t * 30)))
            q.append(tapar(im, T[j]) if j in T else im)
        im = q[0] if mez == 1 else np.mean(q, 0).astype(np.uint8)
        im = cv2.LUT(im, lut); zz = z * (1 + .012 * k / max(n, 60))
        if nuevo and k < 5:                                   # entra el próximo entrevistado: barrido corto
            ac = np.zeros((H, W, 3), np.float32)
            for u in range(7): ac += encuadrar(im, zz, cx, cy, .85 * (1 - (k + u / 7) / 5) ** 3)
            o = (ac / 7).astype(np.uint8)
        else:
            o = encuadrar(im, zz, cx, cy); o = cv2.addWeighted(o, 1.4, cv2.GaussianBlur(o, (0, 0), 1.8), -.4, 0)
        g = cv2.cvtColor(o, cv2.COLOR_BGR2GRAY); o = cv2.addWeighted(o, 1.08, cv2.cvtColor(g, cv2.COLOR_GRAY2BGR), -.08, 0)
        p.stdin.write(subtitular(o, (s["f0"] + k) / FPS, fin).tobytes())
    p.stdin.close(); p.wait(); return i

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True); ids = [int(a) for a in sys.argv[5:]] or range(len(SEG)); ids = sorted(ids, key=lambda i: -SEG[i]["n"])
    with ProcessPoolExecutor(4) as ex: list(ex.map(uno, ids))
    print("ok", len(ids))
