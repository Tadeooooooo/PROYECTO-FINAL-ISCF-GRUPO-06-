import sys, torch, soundfile as sf
from transformers import AutoProcessor, MusicgenForConditionalGeneration
modelo, salida = sys.argv[1], sys.argv[2]
proc = AutoProcessor.from_pretrained(modelo)
m = MusicgenForConditionalGeneration.from_pretrained(modelo, torch_dtype=torch.float32)
p = "upbeat indie pop instrumental, bright acoustic guitar strumming, groovy bass, tight live drums with hand claps, warm and happy, summer vibe, 120 bpm"
sr = m.config.audio_encoder.sampling_rate
for semilla in (7, 21):
    torch.manual_seed(semilla)
    ins = proc(text=[p], padding=True, return_tensors="pt")
    out = m.generate(**ins, max_new_tokens=1300, do_sample=True, guidance_scale=3.5)
    a = out[0].float().numpy().T  # (muestras, canales)
    sf.write(f"{salida}/estereo_{semilla}.wav", a, sr)
    print("ok", semilla, a.shape, flush=True)
