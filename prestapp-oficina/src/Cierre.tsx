import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

// Cierre con el logo: capa transparente que tapa el último cuadro del video. Marca: azul #283B96, verde #50B948, Poppins.
export const DURACION = 84;
const AZUL = "#283B96", NOCHE = "#1A2466", VERDE = "#50B948", P = "Poppins";
loadFont({ family: P, url: staticFile("fonts/poppins-latin-800-normal.woff2"), weight: "800" });
const res = (f: number, d: number, damping: number) => spring({ frame: f - d, fps: 30, config: { damping, mass: 0.6, stiffness: 190 } });
const tr = (f: number, a: number, b: number, e = Easing.bezier(0.22, 1, 0.36, 1)) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

export const Cierre: React.FC = () => {
  const f = useCurrentFrame() - 8;
  const circulo = (d: number, color: string) => {
    const r = tr(f, d, d + 12, Easing.bezier(0.5, 0, 0.2, 1)) * 1160;
    return <div style={{ position: "absolute", left: 540 - r, top: 960 - r, width: r * 2, height: r * 2, borderRadius: "50%", backgroundColor: color }} />;
  };
  const logo = res(f, 5, 12), usuario = res(f, 15, 22);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {circulo(-8, VERDE)}
      {circulo(-3, AZUL)}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 46%, ${AZUL} 0px, ${NOCHE} 1150px)`, opacity: tr(f, 9, 20) }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 720, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 2), scale: String(0.5 + 0.5 * logo) }}>
        <div style={{ padding: "58px 78px", borderRadius: 999, backgroundColor: "#fff", boxShadow: "0 26px 60px rgba(8,12,44,0.5)" }}>
          <Img src={staticFile("marca/logo.png")} style={{ width: 640, height: (640 * 456) / 1400, display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1130, overflow: "hidden", textAlign: "center", fontFamily: P, fontWeight: 800, fontSize: 76, lineHeight: 1.25, letterSpacing: "-0.02em", color: "#fff" }}>
        <div style={{ translate: `0px ${(1 - usuario) * 115}%` }}>@prestapp.ar</div>
      </div>
    </AbsoluteFill>
  );
};
