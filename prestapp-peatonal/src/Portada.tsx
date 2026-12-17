import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { JAKARTA } from "./Capa";

// Portada del video: cuadro del segundo 51.017 (risa a cámara) + logo arriba sobre el cielo + título abajo
// (sobre piernas y piso, sin tapar caras). Todo lo importante queda dentro del recorte 3:4 de la grilla (y 240–1680).
// El cuadro original (public/original_portada.png) no se sube al repositorio.
const C = { verde: "#4EC148", noche: "#171F54" };

const LogoMarca: React.FC = () => (
  <div style={{ position: "absolute", left: 80, top: 290, height: 104, padding: "0 42px 0 30px", borderRadius: 999, backgroundColor: "#fff", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 14px 36px rgba(0,0,0,0.3)" }}>
    <Img src={staticFile("logos/prestapp_icono.png")} style={{ height: 66, width: (66 * 374) / 453 }} />
    <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 52, letterSpacing: "-0.02em", color: "#1F2A9C" }}>
      Prest<span style={{ color: C.verde }}>app</span>
    </div>
  </div>
);

// Texto blanco con borde negro grueso, igual que los subtítulos del video.
const Contorno: React.FC<{ children: React.ReactNode; style: React.CSSProperties; borde: number }> = ({ children, style, borde }) => (
  <div style={{ position: "relative", ...style }}>
    <div style={{ WebkitTextStroke: `${borde}px #000`, color: "#000" }}>{children}</div>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
  </div>
);

export const Portada: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Img src={staticFile("original_portada.png")} style={{ width: 1080, height: 1920 }} />
    <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 82%, rgba(0,0,0,0.7) 100%)" }} />
    <LogoMarca />
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1300, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ padding: "12px 30px", borderRadius: 999, backgroundColor: C.verde, fontFamily: JAKARTA, fontWeight: 800, fontSize: 30, letterSpacing: "0.18em", color: C.noche, boxShadow: "0 10px 26px rgba(0,0,0,0.35)" }}>
        PREGUNTAS EN LA PEATONAL
      </div>
      <Contorno borde={22} style={{ marginTop: 22, fontFamily: JAKARTA, fontWeight: 800, fontSize: 118, lineHeight: 1.04, letterSpacing: "-0.02em", textAlign: "center", color: "#fff" }}>
        ¿Cómo vivís
        <br />
        la <span style={{ color: C.verde }}>Navidad</span>?
      </Contorno>
    </div>
  </AbsoluteFill>
);
