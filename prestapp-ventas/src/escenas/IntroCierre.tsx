import React from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { Leyenda, LogoPastilla } from "../componentes/Base";
import { BrowserFrame } from "../componentes/Marcos";
import { Chip, ConVerde } from "../componentes/Textos";
import { CLIENTE } from "../config/datos";
import { PLANES } from "../config/planes";
import { PantallaPlan } from "../pantallas/Web";
import { C, COL, FPS, JAKARTA, NAV, NAV_ALTO, NUNITO, RESORTE, sale, tramo } from "../estilo";

// Portada / intro: logo arriba a la izquierda, chip, título y, a la derecha, el navegador con "Seleccioná el PLAN".
export const Portada: React.FC<{ animada?: boolean; dur?: number }> = ({ animada = false, dur = 999 }) => {
  const f = animada ? useCurrentFrame() : 200;
  const logo = spring({ frame: f - 2, fps: FPS, config: RESORTE });
  const chip = tramo(f, 10, 24);
  const tit = tramo(f, 16, 36);
  const sub = tramo(f, 30, 48);
  const fuera = animada ? tramo(f, dur - 14, dur, sale) : 0;
  void CLIENTE;
  return (
    <AbsoluteFill style={{ opacity: 1 - fuera }}>
      <LogoPastilla ancho={210} style={{ position: "absolute", left: 64, top: 48, opacity: Math.min(1, logo * 1.4), scale: String(0.9 + 0.1 * logo) }} />
      <div style={{ position: "absolute", left: COL.x, top: 340, width: COL.ancho }}>
        <div style={{ opacity: chip, translate: `${(1 - chip) * -24}px 0px` }}>
          <Chip texto="PARA COMERCIOS" />
        </div>
        <div style={{ marginTop: 22, fontFamily: JAKARTA, fontWeight: 800, fontSize: 80, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.blanco, opacity: tit, translate: `${(1 - tit) * -40}px 0px` }}>
          <ConVerde texto="Cómo vender con *Prestapp*" />
        </div>
        <div style={{ marginTop: 28, fontFamily: NUNITO, fontWeight: 600, fontSize: 34, color: C.apoyo, opacity: sub, translate: `0px ${(1 - sub) * 16}px` }}>Guía paso a paso de la app de ventas</div>
      </div>
      <BrowserFrame entra={animada ? 14 : -60}>
        <PantallaPlan abierto={0} valor={PLANES.plus.nombre} subir={1} tabla={1} siguiente={1} />
      </BrowserFrame>
      <Leyenda x={NAV.x} y={NAV.y + NAV.barra + NAV_ALTO + 22} ancho={NAV.ancho} v={tramo(f, 30, 44)} />
    </AbsoluteFill>
  );
};

export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const logo = spring({ frame: f - 4, fps: FPS, config: RESORTE });
  const tit = tramo(f, 16, 36);
  const sub = tramo(f, 32, 50);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <LogoPastilla ancho={330} style={{ opacity: Math.min(1, logo * 1.4), scale: String(0.9 + 0.1 * logo) }} />
      <div style={{ marginTop: 64, fontFamily: JAKARTA, fontWeight: 800, fontSize: 96, letterSpacing: "-0.02em", color: C.blanco, opacity: tit, translate: `0px ${(1 - tit) * 30}px` }}>
        <ConVerde texto="¡Listo para vender en *cuotas*!" />
      </div>
      <div style={{ marginTop: 26, fontFamily: NUNITO, fontWeight: 600, fontSize: 38, color: C.apoyo, opacity: sub }}>Prestapp · Tu billetera + cuotas</div>
    </AbsoluteFill>
  );
};
