import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { PhoneFrame } from "../componentes/Marcos";
import { C, JAKARTA } from "../estilo";
import { Cobrar } from "./PantallasMovil";

// Portada del reel con la misma plantilla que las de los otros reels de la billetera:
// fondo azul noche liso, logo en pastilla arriba a la izquierda, chip verde, título en dos líneas (la segunda en verde),
// bajada y el celular cortado abajo a la derecha. 1080x1920; lo importante queda dentro del recorte 3:4 de la grilla
// de Instagram (franja de y = 240 a y = 1680).
const FONDO = "#191E55";
const X = 100;

const LogoMarca: React.FC = () => (
  <div style={{ position: "absolute", left: X, top: 309, height: 116, padding: "0 46px 0 34px", borderRadius: 999, backgroundColor: "#fff", display: "flex", alignItems: "center", gap: 18, boxShadow: "0 14px 36px rgba(4,6,30,0.35)" }}>
    <Img src={staticFile("logos/prestapp_icono.png")} style={{ height: 74, width: (74 * 374) / 453 }} />
    <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 58, letterSpacing: "-0.02em", color: "#1F2A9C" }}>
      Prest<span style={{ color: C.verde }}>app</span>
    </div>
  </div>
);

export const PortadaReel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: FONDO, overflow: "hidden" }}>
    <LogoMarca />
    <div style={{ position: "absolute", left: X, top: 618, fontFamily: JAKARTA, fontWeight: 700, fontSize: 30, letterSpacing: "0.3em", color: C.verde }}>SOLO PARA COMERCIOS</div>
    <div style={{ position: "absolute", left: X, top: 672, fontFamily: JAKARTA, fontWeight: 800, fontSize: 104, lineHeight: 1.1, letterSpacing: "-0.03em", color: C.blanco }}>
      Vendé en cuotas,
      <br />
      <span style={{ color: C.verde }}>sin vueltas.</span>
    </div>
    <div style={{ position: "absolute", left: X, top: 954, fontFamily: JAKARTA, fontWeight: 500, fontSize: 40, letterSpacing: "-0.01em", color: C.blanco }}>Tocá Cobrar y elegí Prestapp.</div>
    <PhoneFrame x={940} y={1026} alto={1330} entra={-100} soloMarco>
      <Cobrar resalte={1} />
    </PhoneFrame>
  </AbsoluteFill>
);
