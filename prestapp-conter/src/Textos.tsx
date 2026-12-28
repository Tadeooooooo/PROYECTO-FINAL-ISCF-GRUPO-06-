import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { CARTELES, CIERRE, GRACIAS, LOGO, TITULO } from "./guion";

// Capa transparente que va encima del montaje. Marca: azul #283B96, verde #50B948, Poppins.
const AZUL = "#283B96", NOCHE = "#1A2466", VERDE = "#50B948", P = "Poppins";
for (const w of ["700", "800"]) loadFont({ family: P, url: staticFile(`fonts/poppins-latin-${w}-normal.woff2`), weight: w });
const GOLPE = 13.952; // cuadros por golpe
const res = (f: number, d = 0, damping = 15) => spring({ frame: f - d, fps: 30, config: { damping, mass: 0.6, stiffness: 190 } });
const tr = (f: number, a: number, b: number, e = Easing.bezier(0.22, 1, 0.36, 1)) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const fuerte = Easing.bezier(0.6, 0, 0.9, 0.3);

const Sube: React.FC<{ v: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ v, children, style }) => (
  <div style={{ overflow: "hidden", padding: "0 30px 0.1em", ...style }}>
    <div style={{ translate: `0px ${(1 - v) * 115}%` }}>{children}</div>
  </div>
);

const Titulo: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= TITULO.hasta + 4) return null;
  const fuera = tr(f, TITULO.hasta - 7, TITULO.hasta, fuerte);
  const late = 1 + 0.025 * Math.max(0, 1 - (f % (GOLPE * 2)) / 9);
  return (
    <AbsoluteFill style={{ opacity: 1 - fuera, scale: String(1 + 0.18 * fuera) }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(26,36,102,0) 44%, rgba(26,36,102,0.72) 64%, rgba(26,36,102,0.93) 82%)` }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1010, textAlign: "center", fontFamily: P, color: "#fff", scale: String(late), transformOrigin: "50% 45%" }}>
        <Sube v={res(f, 1, 22)} style={{ fontWeight: 700, fontSize: 62, lineHeight: 1.15 }}>{TITULO.arriba}</Sube>
        <Sube v={res(f, 5, 22)} style={{ fontWeight: 800, fontSize: 168, lineHeight: 1, letterSpacing: "-0.035em" }}>{TITULO.centro}</Sube>
        <Sube v={res(f, 9, 22)} style={{ fontWeight: 800, fontSize: 196, lineHeight: 0.98, letterSpacing: "-0.035em", color: VERDE }}>{TITULO.destacado}</Sube>
        <div style={{ marginTop: 10, fontWeight: 700, fontSize: 36, opacity: tr(f, 18, 28) }}>{TITULO.dato}</div>
      </div>
    </AbsoluteFill>
  );
};

const Cartel: React.FC<(typeof CARTELES)[number]> = ({ desde, hasta, texto }) => {
  const f = useCurrentFrame();
  if (f < desde || f > hasta) return null;
  const v = res(f, desde), s = tr(f, hasta - 7, hasta, fuerte);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1330, display: "flex", justifyContent: "center", opacity: Math.min(1, v * 2) * (1 - s), translate: `${(1 - v) * -260 + s * 260}px 0px` }}>
      <div style={{ display: "flex", alignItems: "stretch", borderRadius: 22, overflow: "hidden", boxShadow: "0 16px 40px rgba(10,14,50,0.45)", rotate: "-2deg" }}>
        <div style={{ width: 22, backgroundColor: VERDE }} />
        <div style={{ backgroundColor: AZUL, color: "#fff", fontFamily: P, fontWeight: 800, fontSize: 62, lineHeight: 1.1, letterSpacing: "-0.02em", padding: "22px 40px 24px 30px" }}>{texto}</div>
      </div>
    </div>
  );
};

const Gracias: React.FC = () => {
  const f = useCurrentFrame();
  if (f < GRACIAS.desde || f > GRACIAS.hasta + 4) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 520, textAlign: "center", fontFamily: P, fontWeight: 800, fontSize: 112, lineHeight: 1.06, letterSpacing: "-0.03em", color: "#fff", textShadow: "0 6px 26px rgba(8,12,44,0.7)" }}>
      {GRACIAS.texto.split("\n").map((l, i) => (
        <Sube key={l} v={res(f, GRACIAS.desde + 2 + i * 4, 22)} style={{ color: i ? VERDE : "#fff", paddingBottom: "0.16em", marginBottom: "-0.1em" }}>{l}</Sube>
      ))}
    </div>
  );
};

// Cierre: dos círculos de marca tapan la foto justo en el cambio de sección del tema y entra el logo.
const Cierre: React.FC = () => {
  const f = useCurrentFrame() - LOGO;
  if (f < -8) return null;
  const circulo = (d: number, color: string) => {
    const r = tr(f, d, d + 12, Easing.bezier(0.5, 0, 0.2, 1)) * 1160;
    return <div style={{ position: "absolute", left: 540 - r, top: 960 - r, width: r * 2, height: r * 2, borderRadius: "50%", backgroundColor: color }} />;
  };
  const logo = res(f, 5, 12);
  const late = f > 20 ? 1 + 0.018 * Math.max(0, 1 - (f % (GOLPE * 2)) / 10) : 1;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {circulo(-8, VERDE)}
      {circulo(-3, AZUL)}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 46%, ${AZUL} 0px, ${NOCHE} 1150px)`, opacity: tr(f, 9, 20) }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 720, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 2), scale: String((0.5 + 0.5 * logo) * late) }}>
        <div style={{ padding: "58px 78px", borderRadius: 999, backgroundColor: "#fff", boxShadow: "0 26px 60px rgba(8,12,44,0.5)" }}>
          <Img src={staticFile("marca/logo.png")} style={{ width: 640, height: (640 * 456) / 1400, display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1130, textAlign: "center", fontFamily: P, color: "#fff" }}>
        <Sube v={res(f, 16, 22)} style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{CIERRE.usuario}</Sube>
        <div style={{ marginTop: 8, fontWeight: 700, fontSize: 38, opacity: 0.88 * tr(f, 26, 38) }}>{CIERRE.dato}</div>
      </div>
    </AbsoluteFill>
  );
};

export const Textos: React.FC = () => (
  <AbsoluteFill>
    <Titulo />
    {CARTELES.map((c) => <Cartel key={c.texto} {...c} />)}
    <Gracias />
    <Cierre />
  </AbsoluteFill>
);
