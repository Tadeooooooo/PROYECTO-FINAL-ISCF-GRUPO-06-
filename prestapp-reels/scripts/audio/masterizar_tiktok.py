# Uso: masterizar.py <entrada.wav> <salida.wav>
import sys, subprocess, numpy as np, librosa, json
ent, sal = sys.argv[1], sys.argv[2]
y, sr = librosa.load(ent, sr=None, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, start_bpm=120, tightness=400)
bt = librosa.frames_to_time(beats, sr=sr)
# Grilla de golpes por regresión: t_i = a + p*i (más precisa que el tempo promedio).
idx = np.round((bt - bt[0]) / np.median(np.diff(bt))).astype(int)
p, a = np.polyfit(idx, bt, 1)
tempo = 60.0 / p
# Primer golpe de la grilla después de 0.3 s (así arranca con el golpe y no con un silencio).
k = int(np.ceil((0.3 - a) / p))
inicio = a + k * p
factor = p / 0.5  # atempo: lleva el período a exactamente 0.5 s (120 BPM)
dur = 24.0
filtro = f"atrim=start={inicio:.4f},asetpts=PTS-STARTPTS,atempo={factor:.5f},atrim=duration={dur+0.2},afade=t=out:st={dur-0.7}:d=0.7,aresample=48000"
tmp = sal + ".tmp.wav"
subprocess.run(["ffmpeg","-v","error","-y","-i",ent,"-af",filtro,"-ac","2",tmp],check=True)
# Normalización a -14 LUFS (estándar de TikTok/Instagram), pico verdadero -1 dBTP, en dos pasadas.
r = subprocess.run(["ffmpeg","-hide_banner","-i",tmp,"-af","loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}")+1])
ln = f"loudnorm=I=-14:TP=-1.0:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg","-v","error","-y","-i",tmp,"-af",ln+",aresample=48000","-ar","48000","-c:a","pcm_s16le",sal],check=True)
print(f"tempo original {tempo:.1f} → 120 (x{factor:.4f}), recorte inicial {inicio:.3f}s, LUFS medido {m['input_i']}")
