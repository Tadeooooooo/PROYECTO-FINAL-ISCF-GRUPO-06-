"""Une los clips, suma los textos (PNG transparentes) y el tema. Uso: unir.py <carpeta_clips> <tema.mp3|-> <salida.mp4> <alto> <crf> <preset>"""
import sys, os, glob, subprocess, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from edicion import armar, FPS, CANCION_INICIO
CL, TEMA, SAL, H, CRF, PRE = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5], sys.argv[6]; W = H * 9 // 16
clips, ini, logo, total = armar(); dur = total / FPS
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
png = {int(os.path.basename(p).split("-")[1][:-4]): p for p in glob.glob(AQUI + "/out/textos/*/element-*.png")}
cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-"]
if TEMA != "-":
    cmd += ["-ss", str(CANCION_INICIO), "-t", f"{dur:.3f}", "-i", TEMA]
    af = f"afade=t=in:d=0.03,afade=t=out:st={dur-1.6:.2f}:d=1.6,loudnorm=I=-14:TP=-2.0:LRA=11,aresample=48000"
else:
    cmd += ["-f", "lavfi", "-t", f"{dur:.3f}", "-i", "anullsrc=r=48000:cl=stereo"]; af = "anull"
cmd += ["-map", "0:v", "-map", "1:a", "-af", af, "-c:a", "aac", "-b:a", "256k", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
        "-c:v", "libx264", "-preset", PRE, "-crf", CRF, "-profile:v", "high", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-shortest", SAL]
p = subprocess.Popen(cmd, stdin=subprocess.PIPE); n = 0; f = None
def poner(im):
    global n
    if n in png:
        o = cv2.imread(png[n], cv2.IMREAD_UNCHANGED)
        if o.shape[2] == 4:
            if o.shape[0] != H: o = cv2.resize(o, (W, H), interpolation=cv2.INTER_AREA)
            a = o[..., 3:].astype(np.uint16); im = ((o[..., :3].astype(np.uint16) * a + im.astype(np.uint16) * (255 - a) + 127) // 255).astype(np.uint8)
        else: im = cv2.resize(o, (W, H), interpolation=cv2.INTER_AREA) if o.shape[0] != H else o
    p.stdin.write(im.tobytes()); n += 1
for i, c in enumerate(clips):
    v = cv2.VideoCapture(f"{CL}/{i:02d}.mp4"); m = 0
    while True:
        ok, g = v.read()
        if not ok: break
        f = g; poner(f); m += 1
    assert m == c["f1"] - c["f0"], (i, m, c)
while n < total: poner(f)
p.stdin.close(); p.wait(); print("ok", n, "cuadros")
