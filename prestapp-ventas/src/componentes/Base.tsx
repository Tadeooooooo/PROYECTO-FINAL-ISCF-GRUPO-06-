import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, NUNITO } from "../estilo";

// Fondo azul noche con degradé y círculos muy suaves que derivan lento.
const CIRCULOS = [
  { x: 160, y: 220, r: 420, op: 0.045, fase: 0 },
  { x: 1720, y: 960, r: 560, op: 0.04, fase: 2 },
  { x: 1260, y: 90, r: 300, op: 0.04, fase: 4 },
  { x: 380, y: 1030, r: 340, op: 0.035, fase: 1 },
];
export const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.noche} 0%, ${C.noche2} 100%)` }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${1180 + 110 * Math.sin(f / 170)}px ${540 + 70 * Math.cos(f / 200)}px, rgba(36,52,143,0.85) 0px, rgba(36,52,143,0) 880px)`,
        }}
      />
      {CIRCULOS.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.x - c.r + 34 * Math.sin(f / 120 + c.fase),
            top: c.y - c.r + 26 * Math.cos(f / 140 + c.fase),
            width: c.r * 2,
            height: c.r * 2,
            borderRadius: "50%",
            backgroundColor: "#fff",
            opacity: c.op,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Logo horizontal de Prestapp (archivo 1400x454) en pastilla blanca con sombra suave.
export const LogoPastilla: React.FC<{ ancho: number; style?: React.CSSProperties }> = ({ ancho, style }) => {
  const alto = (ancho * 454) / 1400;
  return (
    <div style={{ display: "inline-block", backgroundColor: "#fff", padding: `${alto * 0.34}px ${alto * 0.62}px`, borderRadius: 999, boxShadow: "0 14px 40px rgba(4,6,30,0.35)", ...style }}>
      <Img src={staticFile("logos/prestapp_logo_horizontal.png")} style={{ width: ancho, height: alto, display: "block" }} />
    </div>
  );
};

// Leyenda chica y discreta en las pantallas con montos.
export const Leyenda: React.FC<{ x: number; y: number; ancho: number; v?: number }> = ({ x, y, ancho, v = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: ancho, textAlign: "center", fontFamily: NUNITO, fontWeight: 600, fontSize: 20, letterSpacing: "0.04em", color: "rgba(255,255,255,0.55)", opacity: v }}>
    Datos y montos de ejemplo
  </div>
);
