import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, cruce, tramo } from "../estilo";

// ----- Cámara: zoom suave (1.0 → 1.25) hacia la zona de la acción -----
export type Cam = { en: number; z: number; foco?: [number, number] };
export const camaraEn = (cams: Cam[], f: number, ancho: number, alto: number) => {
  const vista = (c: Cam) => {
    const z = c.z;
    const vw = ancho / z;
    const vh = alto / z;
    const [fx, fy] = c.foco ?? [ancho / 2, alto / 2];
    return { z, cx: Math.min(ancho - vw / 2, Math.max(vw / 2, fx)), cy: Math.min(alto - vh / 2, Math.max(vh / 2, fy)) };
  };
  let v = vista(cams[0] ?? { en: 0, z: 1 });
  for (const c of cams.slice(1)) {
    if (f < c.en) break;
    const s = vista(c);
    const t = tramo(f, c.en, c.en + 24, cruce);
    v = { z: interpolate(t, [0, 1], [v.z, s.z]), cx: interpolate(t, [0, 1], [v.cx, s.cx]), cy: interpolate(t, [0, 1], [v.cy, s.cy]) };
  }
  return `translate(${ancho / 2 - v.cx * v.z}px, ${alto / 2 - v.cy * v.z}px) scale(${v.z})`;
};

// ----- Cursor animado: llega a cada punto en el cuadro "en"; con click hace un pulso verde -----
export type Paso = { en: number; x: number; y: number; click?: boolean };
const MOVER = 20;

export const ClickRipple: React.FC<{ x: number; y: number; en: number; escala?: number }> = ({ x, y, en, escala = 1 }) => {
  const f = useCurrentFrame();
  if (f < en || f > en + 26) return null;
  const t = tramo(f, en, en + 24);
  const r = 34 * escala;
  return (
    <>
      <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${4 * escala}px solid ${C.verde}`, scale: String(0.3 + 1.2 * t), opacity: 1 - t }} />
      <div style={{ position: "absolute", left: x - r * 0.55, top: y - r * 0.55, width: r * 1.1, height: r * 1.1, borderRadius: "50%", backgroundColor: "rgba(78,193,72,0.35)", scale: String(0.4 + 0.8 * t), opacity: 1 - t }} />
    </>
  );
};

export const Cursor: React.FC<{ pasos: Paso[]; escala?: number; desaparece?: number }> = ({ pasos, escala = 1, desaparece }) => {
  const f = useCurrentFrame();
  if (!pasos.length || f < pasos[0].en - 10) return null;
  let x = pasos[0].x;
  let y = pasos[0].y;
  for (let i = 1; i < pasos.length; i++) {
    const p = pasos[i];
    const ini = Math.max(pasos[i - 1].en, p.en - MOVER);
    if (f < ini) break;
    const t = tramo(f, ini, p.en, cruce);
    x = interpolate(t, [0, 1], [pasos[i - 1].x, p.x]);
    y = interpolate(t, [0, 1], [pasos[i - 1].y, p.y]);
  }
  const ultimoClick = [...pasos].reverse().find((p) => p.click && f >= p.en);
  const presion = ultimoClick ? interpolate(f - ultimoClick.en, [0, 4, 10], [1, 0.82, 1], { extrapolateRight: "clamp" }) : 1;
  const aparece = tramo(f, pasos[0].en - 10, pasos[0].en);
  const fuera = desaparece !== undefined ? 1 - tramo(f, desaparece, desaparece + 10) : 1;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: "none" }}>
      {pasos.filter((p) => p.click).map((p, i) => <ClickRipple key={i} x={p.x} y={p.y} en={p.en} escala={escala} />)}
      <svg
        width={30 * escala}
        height={34 * escala}
        viewBox="0 0 30 34"
        style={{ position: "absolute", left: x - 4 * escala, top: y - 2 * escala, opacity: aparece * fuera, scale: String(presion), transformOrigin: "4px 2px", filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.35))" }}
      >
        <path d="M4 2l0 25 6.5-6 4.2 10 4.6-2-4.2-9.8 9.3-.4z" fill="#fff" stroke="#11163F" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
