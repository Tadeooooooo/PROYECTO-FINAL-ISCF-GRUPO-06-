"""Sigue los papeles y pantallas con datos (cheques, contratos, firmas, sistema) para desenfocarlos.
Zonas marcadas a mano en algunos cuadros (grilla de 360x640); entre marcas se siguen con SIFT y, si no alcanza, se interpolan.
Uso: tapar.py <lista.txt> <salida.json> <clip>"""
import sys, json, subprocess, numpy as np, cv2
R = lambda a, b, c, d: [(a, c), (b, c), (b, d), (a, d)]
Q = lambda a, c: [(a, c), (366, c - 15), (366, 646), (a + 45, 646)]
C = lambda a, b, c, d: [(a, c), (a + 80, c + 2), (a + 150, c + 25), (b, c + 50), (b - 25, d - 12), (a + 45, d)]
MARCAS = {
"1702": {5.0: {"p": R(282,366,378,432)}, 5.2: {"p": R(255,366,390,457)}, 5.35: {"p": R(228,366,398,472)}, 5.5: {"p": R(205,366,415,502)}, 5.7: {"p": R(180,366,442,557)},
  5.85: {"p": R(162,366,462,592)}, 6.0: {"p": R(156,366,488,646)}, 6.2: {"p": R(160,366,538,646)}, 6.35: {"p": R(172,366,576,646)}, 6.5: {"p": R(165,366,604,646)}, 6.65: {"p": R(150,366,646,690)},
  7.8: {"p": R(250,366,646,690)}, 8.1: {"p": R(250,366,610,646)}, 8.4: {"p": Q(246,570)}, 8.7: {"p": Q(242,540)}, 9: {"p": Q(264,532)}, 12: {"p": Q(280,535)}, 14: {"p": Q(278,545)}, 17: {"p": Q(272,540)}, 20: {"p": Q(275,545)}, 22: {"p": Q(270,545)}},
"1716": {2: {"p": [(125,358),(190,354),(235,378),(228,398),(170,396),(140,376)]}, 2.6: {"p": [(133,372),(205,370),(252,402),(244,428),(180,424),(148,398)]}, 3.2: {"p": [(112,406),(180,398),(254,452),(244,480),(160,480),(130,440)]},
  3.7: {"p": [(89,440),(165,428),(262,498),(254,524),(155,544),(115,490)]}, 4.5: {"p": [(105,480),(182,460),(325,572),(315,594),(195,630),(136,560)]}, 7: {"p": [(115,480),(197,458),(315,588),(314,612),(165,650),(136,560)]},
  11: {"p": [(160,485),(242,468),(362,602),(360,628),(200,650),(171,570)]}, 18: {"p": [(130,485),(217,466),(330,602),(325,628),(170,650),(146,560)]}, 23: {"p": [(127,476),(217,461),(330,597),(325,623),(170,650),(144,560)]}, 26: {"p": [(142,481),(227,464),(343,602),(337,628),(185,650),(156,560)]}},
"1708": {3.85: {"d": R(200,300,405,455)}, 4.0: {"d": R(172,248,408,455)}, 4.2: {"d": [(80,392),(180,392),(335,425),(270,474),(160,442),(80,424)]},
  4.4: {"d": [(74,408),(190,402),(358,442),(358,495),(240,474),(74,452)], "m": R(90,128,280,386)}, 4.6: {"d": [(135,404),(240,402),(366,438),(366,505),(250,474),(135,452)], "m": R(148,188,280,386)},
  4.8: {"d": [(160,420),(300,430),(366,455),(366,505),(200,486),(160,456)], "m": R(182,254,274,386)}, 5.0: {"d": R(178,366,412,520), "m": R(192,332,275,396)}, 5.2: {"d": R(238,366,412,520), "m": R(248,366,282,412)},
  5.5: {"d": R(298,366,436,522), "m": R(328,366,285,415)}, 5.7: {"d": R(355,400,436,522), "m": R(366,400,285,415)},
  25.25: {"d": R(366,400,445,525), "m": R(366,400,305,422)}, 25.4: {"d": R(305,366,445,525), "m": R(330,366,305,422)}, 25.55: {"d": R(294,366,436,555), "m": R(294,366,300,418)}, 25.95: {"d": R(76,130,446,534), "m": R(80,130,296,444)},
  26.05: {"d": R(32,162,446,545), "m": R(36,158,296,424)}, 26.15: {"d": R(-5,188,436,545), "m": R(-5,154,294,428), "c": R(220,270,530,606)}, 26.3: {"d": R(-5,85,450,535), "m": R(-5,108,291,418), "c": C(150,366,450,622)},
  26.45: {"d": R(-5,50,465,520), "m": R(-5,74,286,424), "c": C(62,332,438,602)}, 26.6: {"m": R(-5,24,286,424), "d": R(-5,10,465,520), "c": C(88,318,438,594)}, 26.75: {"c": C(52,288,436,584)}, 26.9: {"c": C(48,280,436,580)},
  27.05: {"c": C(38,268,436,580)}, 27.2: {"c": C(25,256,432,570)}, 27.5: {"c": C(5,234,432,578)}, 28: {"c": C(-10,218,436,578)}, 29: {"c": C(-20,192,442,574)}, 33: {"c": C(-20,186,452,584)}, 37: {"c": C(-32,168,447,578)}, 40: {"c": C(-20,188,441,572)}},
}
def main():
    lista, sal, clip = sys.argv[1:4]; f = [l.split(None, 1)[1].strip() for l in open(lista) if l.startswith(clip + " ")][0]
    d = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f, "-an", "-vf", "fps=30,scale=360:640,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout, np.uint8).reshape(-1, 640, 360)
    K = MARCAS[clip]; ts = sorted(K); sift = cv2.SIFT_create(700); bf = cv2.BFMatcher()
    ref = {}
    for t in ts:
        m = np.zeros((640, 360), np.uint8)
        for p in K[t].values(): cv2.fillPoly(m, [np.int32(p)], 255)
        ref[t] = sift.detectAndCompute(d[min(int(round(t * 30)), len(d) - 1)], cv2.dilate(m, np.ones((90, 90))))
    out = {}; n = [0, 0]
    for i in range(len(d)):
        t = i / 30
        if clip == "1708" and (t < 3.8 or 5.75 < t < 25.2): continue
        if clip != "1708" and t < ts[0] - .5: continue
        a = max([x for x in ts if x <= t] or [ts[0]]); b = min([x for x in ts if x >= t] or [ts[-1]]); k = a if t - a <= b - t else b
        u = 0 if a == b else (t - a) / (b - a); pol = []
        for z in set(K[a]) | set(K[b]):
            if z in K[a] and z in K[b] and len(K[a][z]) == len(K[b][z]): pol.append((np.float32(K[a][z]) * (1 - u) + np.float32(K[b][z]) * u))
            else: pol += [np.float32(K[q][z]) for q in (a, b) if z in K[q]]
        if b - a > .45 or a == b:                          # toma quieta: se corrige con el movimiento real de la cámara
            kp, ds = sift.detectAndCompute(d[i], None); M = None
            if ds is not None and ref[k][1] is not None and len(ds) > 8:
                g = [x for x, y in bf.knnMatch(ref[k][1], ds, k=2) if x.distance < .75 * y.distance]
                if len(g) >= 10:
                    M, inl = cv2.estimateAffinePartial2D(np.float32([ref[k][0][x.queryIdx].pt for x in g]), np.float32([kp[x.trainIdx].pt for x in g]), ransacReprojThreshold=4)
                    if M is not None and (inl.sum() < 9 or not .8 < np.hypot(M[0,0], M[1,0]) < 1.25): M = None
            if M is not None: pol = [cv2.transform(np.float32(p)[None], M)[0] for p in K[k].values()]; n[0] += 1
            else: n[1] += 1
        out[i] = [np.round(p * 2).astype(int).tolist() for p in pol]
    json.dump(out, open(sal, "w")); print(clip, "cuadros", len(out), "seguidos", n[0], "interpolados en toma quieta", n[1])
main()
