"""Arma el sonido: voces parejas, música solo en la cámara rápida y en el cierre, un barrido suave en cada cambio.
Uso: sonido.py <lista.txt> <montaje.json> <tema.mp3> <segundo del tema> <cuadros de cierre> <salida.wav>"""
import sys, json, subprocess, numpy as np
lista, mont, tema, off, cierre, sal = sys.argv[1:]; SR = 48000; FPS = 30
F = dict((l.split(None, 1)[0], l.split(None, 1)[1].strip()) for l in open(lista) if l.strip()); M = json.load(open(mont)); SEG = M["seg"]
def pcm(f, af="anull", ss=0):
    return np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-ss", str(ss), "-i", f, "-vn", "-ac", "1", "-ar", str(SR), "-af", af, "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
N = int((M["total"] + int(cierre)) / FPS * SR); voz = np.zeros(N, np.float32); mus = np.zeros(N, np.float32); env = np.zeros(N, np.float32); fx = np.zeros(N, np.float32)
LIMPIA = "highpass=f=85,afftdn=nr=9:nf=-42,dynaudnorm=f=250:g=9:p=0.85:m=5:r=0.13:t=0.02,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=1.3"
C = {c: pcm(F[c], LIMPIA) for c in {s["clip"] for s in SEG}}
rng = np.random.default_rng(7); base = np.fft.rfft(rng.standard_normal(SR)); fr = np.fft.rfftfreq(SR, 1 / SR)
def barrido(n):
    x = np.fft.irfft(base * np.exp(-((np.log2(np.maximum(fr, 1) / 1100)) ** 2) / 1.6)).astype(np.float32)[:n]; u = np.linspace(0, 1, n)
    return x / np.abs(x).max() * (np.sin(np.pi * u ** 1.4) ** 2).astype(np.float32)
for i, s in enumerate(SEG):
    a, n = int(s["f0"] / FPS * SR), int(s["n"] / FPS * SR)
    if s["tipo"] == "V":
        x = C[s["clip"]][int(s["a"] * SR):][:n].copy(); r = int(.012 * SR); x[:r] *= np.linspace(0, 1, r); x[-r:] *= np.linspace(1, 0, r); voz[a:a+len(x)] += x
    else:
        w = barrido(int(min(.55, max(.3, s["n"] / FPS)) * SR)); fx[a:a+len(w)] += w[:N-a] * .10
        if s["n"] >= 14: env[a:a+n] = 1
    if i and SEG[i-1]["clip"] != s["clip"] and s["tipo"] == "V":
        w = barrido(int(.34 * SR)); k = max(0, a - int(.08 * SR)); fx[k:k+len(w)] += w * .09
z = int(M["total"] / FPS * SR); env[z - int(.25 * SR):] = 2.1
# suaviza entradas y salidas de la música: entra en 60 ms y se va en 350 ms
e = env[::480].copy()
for i in range(1, len(e)): e[i] = max(e[i], e[i-1] - 1 / 35) if e[i] < e[i-1] else min(e[i], e[i-1] + 1 / 3)
env = np.interp(np.arange(N), np.arange(len(e)) * 480, e).astype(np.float32)
t = pcm(tema, "loudnorm=I=-16:TP=-2", float(off)); t = np.resize(t, N); q = int(.7 * SR)
mus = t * env * .30; mus[-q:] *= np.linspace(1, 0, q) ** 1.5
x = voz + mus + fx
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000,volume=1.6dB,alimiter=limit=0.84:level=false", "-ac", "2", "-c:a", "pcm_s24le", sal], input=x.tobytes())
print("sonido", N / SR, "s")
