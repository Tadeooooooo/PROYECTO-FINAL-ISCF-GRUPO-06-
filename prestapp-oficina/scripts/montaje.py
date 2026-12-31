"""Alinea el guion con el audio (posteriores CTC en <tr>/<clip>.npy, 50 por segundo) y arma la lista de cortes.
Uso: montaje.py <tr> <wav> <salida.json> [corta]"""
import sys, re, json, unicodedata, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from guion import GUION, FPS
VOC = json.load(open(os.path.join(sys.argv[1], "voc.json"))) if len(sys.argv) > 1 else {}

CORTA = "corta" in sys.argv

def fichas(t):
    """→ lista de ('p', mostrar, dicho, cortada) · ('/',) · ('R', a, b, v)"""
    o, corte, fuera = [], False, False
    for x in re.findall(r"<[R!] [^>]*>|[\[\]{}/]|[^\s\[\]{}/<>]+", t):
        if x == "[": corte = True
        elif x == "]": corte = False
        elif x in "{}": fuera = CORTA and x == "{"
        elif x == "/": o.append(("/",))
        elif x[:2] == "<!": o.append(("!", float(x[2:-1])))
        elif x[0] == "<": o.append(("R", *map(float, x[3:-1].split())))
        else:
            m, _, d = x.partition("|"); d = d or m
            d = re.sub(r"[^a-záéíóúüñ_]", "", d.lower())
            o.append(("p", m, d, corte or fuera))
    return o

def alinear(L, dichos):
    """Viterbi CTC con comodín de silencio entre palabras. Devuelve (primer pico, último pico) por palabra, en segundos."""
    seq, due = [], []
    for i, d in enumerate(dichos):
        for ch in d.replace("_", "|"):
            if ch in VOC: seq.append(VOC[ch]); due.append(i)
        if d.strip("_"): seq.append(VOC["|"]); due.append(-1)
    bl = VOC["<pad>"]; ext = [bl]; de = [-1]
    for s, d in zip(seq, due): ext += [s, bl]; de += [d, -1]
    ext = np.array(ext); T, N = len(L), len(ext); E = L[:, ext].copy()
    E[:, 0::2] = np.maximum(L[:, [bl]], np.maximum(L[:, [VOC["|"]]], L.max(1, keepdims=True) - 2.5))   # ruido entre palabras: se tolera
    D = np.full(N, -1e18); D[0] = E[0, 0]; D[1] = E[0, 1]; B = np.zeros((T, N), np.int8)
    pue = np.zeros(N, bool); pue[3::2] = ext[3::2] != ext[1:-2:2]
    esp = np.zeros(N, bool); esp[1::2] = ext[1::2] == VOC["|"]
    for t in range(1, T):
        c0 = D; c1 = np.r_[-1e18, D[:-1]]; c2 = np.where(pue, np.r_[-1e18, -1e18, D[:-2]], -1e18)
        M = np.stack([c0, c1, c2]); B[t] = M.argmax(0); D = M.max(0) + E[t]
    j = N - 1 if D[-1] > D[-2] else N - 2; cam = np.zeros(T, int)
    for t in range(T - 1, -1, -1): cam[t] = j; j -= int(B[t, j])
    r = []
    for i in range(len(dichos)):
        k = [t for t in range(T) if de[cam[t]] == i]
        r.append((k[0] / 50, (k[-1] + 1) / 50) if k else None)
    return r

def energia(x, sr):
    h = sr // 100; n = len(x) // h
    e = np.sqrt((x[:n*h].reshape(n, h) ** 2).mean(1)); e = np.convolve(e, np.ones(3) / 3, "same")
    return 20 * np.log10(e + 1e-6)

def bordes(e, pal):
    """Lleva los picos al comienzo y final reales de cada palabra según la energía."""
    voz = np.percentile(e, 85); u = voz - 24; r = []
    for i, p in enumerate(pal):
        if p is None: r.append(None); continue
        ant = next((q[1] for q in reversed(pal[:i]) if q), 0) ; sig = next((q[0] for q in pal[i+1:] if q), len(e) / 100)
        a, b = p; k = int(a * 100); lim = max(int(ant * 100) + 1, k - 40)
        while k > lim and e[min(k, len(e)-1)] > u: k -= 1
        if k == lim and lim > k - 41: k = lim + int(np.argmin(e[lim:int(a*100)+1])) if int(a*100) > lim else k
        ini = k / 100
        k = min(int(b * 100), len(e) - 1); lim = min(int(sig * 100) - 1, k + 45, len(e) - 1)
        while k < lim and e[k] > u: k += 1
        if k >= lim and lim > int(b * 100): k = int(b*100) + int(np.argmin(e[int(b*100):lim+1]))
        r.append([ini, max(k / 100, b)])
    return r

def armar(tr, wav):
    seg, subs, inf = [], [], []; T = 0.
    HOLGA, PAUSA = .08, .60
    for clip, texto in GUION:
        F = fichas(texto); x, sr = sf.read(f"{wav}/{clip}.wav"); L = np.load(f"{tr}/{clip}.npy"); e = energia(x, sr)
        P = [f for f in F if f[0] == "p"]; crudo = []; lote = []; t0 = 0.
        for f in F + [("!", len(L) / 50)]:                # se alinea por partes: nada cruza una cámara rápida ni un tope
            if f[0] == "p": lote.append(f[2])
            if f[0] in "R!":
                t1 = f[1] + (.12 if f[0] == "R" else 0)
                if lote: crudo += [q and (q[0] + t0, q[1] + t0) for q in alinear(L[int(t0*50):int(t1*50)], lote)]
                t0 = f[2] - .05 if f[0] == "R" else t1; lote = []
        t0 = 0.; pos = bordes(e, crudo)
        for i, q in enumerate(pos):                      # palabra sin audio propio ("en" agregado): se pega a la siguiente
            if q is None: s = next(z for z in pos[i+1:] if z); pos[i] = [s[0], s[0] + .01]
        i = -1; act = None; blo = None; prev = None; plan = []
        for f in F:
            if f[0] == "/": blo = None; continue
            if f[0] == "!": continue
            if f[0] == "R": plan.append(["R", f[1], f[2], f[3]]); act = blo = None; continue
            i += 1
            if f[3]: act = None; continue
            a, b = pos[i]
            if act and a - act[2] > PAUSA: act = None
            if act is None: act = ["V", a, b, [], i]; plan.append(act)
            act[2] = max(act[2], b)
            if blo is None: blo = {"p": []}; plan_sub = blo; subs.append(blo)
            blo["p"].append((f[1], act, a, b))
        # márgenes de aire: nunca pisan una palabra vecina
        for k, s in enumerate(plan):
            if s[0] != "V": continue
            i0 = s[4]; antes = max([q[1] for q in pos[:i0]] + [0]); j = max(n for n, q in enumerate(pos) if q[1] <= s[2] + 1e-6 and n >= i0)
            desp = pos[j+1][0] if j + 1 < len(pos) else len(x) / sr
            s[1] = max(s[1] - HOLGA, min(s[1], (antes + s[1]) / 2 if antes > s[1] - 2*HOLGA else 0)); cola = .15
            s[2] = min(s[2] + cola, max(s[2], (desp + s[2]) / 2 if desp < s[2] + 2*cola else 1e9), len(x) / sr - .02)
        for s, z in zip(plan, plan[1:]):                  # la cámara rápida arranca donde termina la voz y termina donde vuelve
            if z[0] == "R" and s[0] == "V" and s[2] > z[1] - 1: z[1] = s[2]
            if s[0] == "R" and z[0] == "V": s[2] = min(s[2], z[1])
        for k, s in enumerate(plan):
            v = s[3] if s[0] == "R" else 1.0; n = max(1, round((s[2] - s[1]) / v * FPS))
            d = dict(clip=clip, tipo=s[0], a=round(s[1], 3), vel=v, f0=round(T * FPS), n=n); s.append(d); seg.append(d); T = (d["f0"] + n) / FPS
        for k in range(len(P) - 1):                       # aviso de posibles "eh" escondidos
            if not P[k][3] and not P[k+1][3] and crudo[k] and crudo[k+1] and crudo[k+1][0] - crudo[k][1] > .55:
                h = e[int(crudo[k][1]*100):int(crudo[k+1][0]*100)]; inf.append(f"{clip} {crudo[k][1]:.2f}-{crudo[k+1][0]:.2f} {P[k][1]}···{P[k+1][1]} con voz {np.mean(h > np.percentile(e, 85) - 24):.0%}")
    out = []
    for b in subs:
        ws = [(w, act[-1]["f0"] / FPS + a - act[-1]["a"], act[-1]["f0"] / FPS + z - act[-1]["a"]) for w, act, a, z in b["p"]]
        out.append(dict(ini=round(ws[0][1], 3), fin=round(ws[-1][2], 3), pal=[[w, round(max(p, 0), 3)] for w, p, q in ws]))
    return dict(total=round(T * FPS), seg=seg, subs=out, avisos=inf)

if __name__ == "__main__":
    m = armar(sys.argv[1], sys.argv[2]); json.dump(m, open(sys.argv[3], "w"), ensure_ascii=False, indent=0)
    print("total", m["total"] / FPS, "s ·", len(m["seg"]), "tramos ·", len(m["subs"]), "bloques")
