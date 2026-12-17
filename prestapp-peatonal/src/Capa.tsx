import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CONGELADO, FPS, MARCADOR, PREGUNTAS, SUBTITULOS, VOTOS, type Pregunta, type Sub } from "./guion";

// Capa transparente que va ENCIMA del video original (no se toca la imagen, los cortes ni el audio).
export const JAKARTA = "Plus Jakarta Sans";
for (const peso of ["700", "800"]) loadFont({ family: JAKARTA, url: staticFile(`fonts/plus-jakarta-sans-latin-${peso}-normal.woff2`), weight: peso });

const C = { verde: "#4EC148", noche: "#171F54", rojo: "#E0393E", blanco: "#FFFFFF" };
const suave = Easing.bezier(0.22, 1, 0.36, 1);
const tramo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });

// Subtítulos en el tercio inferior y, DEBAJO de ellos, el cartel de la pregunta (compacto): en todas las tomas
// esa zona es piernas o piso, así no se tapan caras ni torsos. Arriba no sirve: en los planos cerrados las cabezas
// llegan casi al borde superior.
const SUB_Y = 1290; // centro de los subtítulos
const CARTEL_ARRIBA = 1384; // borde superior del cartel de la pregunta

// ------------------------------------------------------------------ subtítulos
// Blanco con borde negro grueso (como el cartel "Que River gane siempre" del video). La palabra que se está
// diciendo va en verde; el tiempo de cada palabra se reparte según su largo.
const Subtitulo: React.FC<{ s: Sub; hasta: number; t: number }> = ({ s, hasta, t }) => {
  const entra = tramo(t, s.ini, s.ini + 0.14);
  const sale = tramo(t, hasta - 0.08, hasta);
  const palabras = s.texto.split(" ");
  const largo = palabras.reduce((a, p) => a + p.length + 1, 0);
  let acum = 0;
  const marcas = palabras.map((p) => {
    const desde = s.ini + ((s.fin - s.ini) * acum) / largo;
    acum += p.length + 1;
    return desde;
  });
  const actual = marcas.reduce((k, m, i) => (t >= m ? i : k), 0);
  const capa = (borde: boolean) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignContent: "center",
        columnGap: "0.26em",
        fontFamily: JAKARTA,
        fontWeight: 800,
        fontSize: 64,
        lineHeight: 1.14,
        letterSpacing: "-0.01em",
        textAlign: "center",
        color: C.blanco,
        WebkitTextStroke: borde ? "20px #000" : undefined,
      }}
    >
      {palabras.map((p, i) => (
        <span key={i} style={{ color: !borde && i === actual && palabras.length > 1 ? C.verde : undefined }}>
          {p}
        </span>
      ))}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 70, width: 940, top: SUB_Y - 100, height: 200, opacity: entra * (1 - sale), scale: String(0.86 + 0.14 * entra), translate: `0px ${(1 - entra) * 14}px` }}>
      {capa(true)}
      {capa(false)}
    </div>
  );
};

const Subtitulos: React.FC<{ t: number }> = ({ t }) => {
  const i = SUBTITULOS.findIndex((s, k) => {
    const sig = SUBTITULOS[k + 1];
    const hasta = Math.min(s.fin + 0.3, sig ? sig.ini : Infinity);
    return t >= s.ini && t < hasta;
  });
  if (i < 0) return null;
  const s = SUBTITULOS[i];
  const sig = SUBTITULOS[i + 1];
  return <Subtitulo s={s} hasta={Math.min(s.fin + 0.3, sig ? sig.ini : Infinity)} t={t} />;
};

// ------------------------------------------------------------------ cartel de la pregunta
const Encabezado: React.FC<{ texto: string; color?: string }> = ({ texto, color = C.verde }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 21, letterSpacing: "0.2em", color }}>{texto}</div>
    <Img src={staticFile("logos/prestapp_icono.png")} style={{ height: 30, width: (30 * 374) / 453 }} />
  </div>
);

const Numero: React.FC<{ valor: number; ultimo: number; t: number }> = ({ valor, ultimo, t }) => {
  const pop = ultimo > 0 ? interpolate(t - ultimo, [0, 0.08, 0.4], [1, 1.45, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 52, lineHeight: 1, scale: String(pop) }}>{valor}</div>;
};

const Marcador: React.FC<{ t: number }> = ({ t }) => {
  const votos = (q: "noel" | "grinch") => VOTOS.filter((v) => v.para === q && t >= v.en);
  const noel = votos("noel");
  const grinch = votos("grinch");
  const gana = tramo(t, MARCADOR.ganador, MARCADOR.ganador + 0.3);
  const caja = (titulo: string, fondo: string, color: string, lista: typeof noel, brillo: number): React.ReactNode => (
    <div
      style={{
        flex: 1,
        height: 74,
        borderRadius: 22,
        backgroundColor: fondo,
        color,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        boxShadow: brillo > 0 ? `0 0 0 ${5 * brillo}px #FFD54A, 0 0 ${26 * brillo}px rgba(255,213,74,0.8)` : undefined,
        scale: String(1 + 0.04 * brillo),
      }}
    >
      <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 26, letterSpacing: "0.06em" }}>{titulo}</div>
      <Numero valor={lista.length} ultimo={lista.length ? lista[lista.length - 1].en : 0} t={t} />
    </div>
  );
  return (
    <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 14 }}>
      {caja("GRINCH", C.verde, C.noche, grinch, 0)}
      <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 26, color: C.noche }}>VS</div>
      {caja("PAPÁ NOEL", C.rojo, C.blanco, noel, gana)}
    </div>
  );
};

const Cartel: React.FC<{ p: Pregunta; t: number }> = ({ p, t }) => {
  const entra = tramo(t, p.ini, p.ini + 0.25);
  const sale = tramo(t, p.fin - 0.15, p.fin);
  const palabras = p.texto.split(" ");
  const conMarcador = p.numero === 3 && t >= MARCADOR.desde;
  const cambio = p.numero === 3 ? tramo(t, MARCADOR.desde, MARCADOR.desde + 0.3) : 0;
  const ganador = p.numero === 3 && t >= MARCADOR.ganador;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        width: 940,
        top: CARTEL_ARRIBA,
        boxSizing: "border-box",
        padding: "14px 26px 16px",
        borderRadius: 26,
        backgroundColor: "rgba(255,255,255,0.96)",
        boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
        opacity: entra * (1 - sale),
        translate: `0px ${(1 - entra) * 24}px`,
      }}
    >
      <Encabezado texto={ganador ? "¡GANA PAPÁ NOEL!" : conMarcador ? "PREGUNTA 3 · ¿GRINCH O PAPÁ NOEL?" : `PREGUNTA ${p.numero}`} color={ganador ? C.rojo : C.verde} />
      {conMarcador ? (
        <div style={{ opacity: cambio, translate: `0px ${(1 - cambio) * 16}px` }}>
          <Marcador t={t} />
        </div>
      ) : (
        <div style={{ marginTop: 4, fontFamily: JAKARTA, fontWeight: 800, fontSize: 36, lineHeight: 1.14, letterSpacing: "-0.015em", color: C.noche }}>
          {palabras.map((w, i) => {
            const en = p.ini + ((p.habla - p.ini) * i) / palabras.length;
            const v = tramo(t, en, en + 0.18);
            return (
              <span key={i} style={{ display: "inline-block", marginRight: "0.24em", opacity: v, translate: `0px ${(1 - v) * 10}px` }}>
                {w}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Carteles: React.FC<{ t: number }> = ({ t }) => {
  if (t >= CONGELADO.ini && t < CONGELADO.fin) return null;
  const p = PREGUNTAS.find((q) => t >= q.ini && t < q.fin);
  return p ? <Cartel p={p} t={t} /> : null;
};

// ------------------------------------------------------------------ composición
export const Capa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill>
      <Carteles t={t} />
      <Subtitulos t={t} />
    </AbsoluteFill>
  );
};
