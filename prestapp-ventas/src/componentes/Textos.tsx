import React from "react";
import { useCurrentFrame } from "remotion";
import { C, COL, JAKARTA, NUNITO, sale, tramo } from "../estilo";

// "Texto con *palabra clave*": la parte entre asteriscos va en verde.
export const ConVerde: React.FC<{ texto: string }> = ({ texto }) => (
  <>
    {texto.split(/(\*[^*]+\*)/).map((t, i) => (t.startsWith("*") ? <span key={i} style={{ color: C.verde }}>{t.slice(1, -1)}</span> : <span key={i}>{t}</span>))}
  </>
);

export const Chip: React.FC<{ texto: string; style?: React.CSSProperties }> = ({ texto, style }) => (
  <div style={{ display: "inline-block", fontFamily: JAKARTA, fontWeight: 800, fontSize: 24, letterSpacing: "0.26em", color: C.verde, ...style }}>{texto}</div>
);

// Texto del paso, a la izquierda: chip verde, título grande con la palabra clave en verde y una línea de explicación.
export type Caption = { chip: string; titulo: string; apoyo?: string; cartel?: string; cartelDesde?: number };
export const StepCaption: React.FC<{ c: Caption; dur: number; arriba?: number }> = ({ c, dur, arriba = 300 }) => {
  const f = useCurrentFrame();
  const chip = tramo(f, 4, 18);
  const tit = tramo(f, 8, 26);
  const apo = tramo(f, 18, 36);
  const cartel = c.cartel ? tramo(f, c.cartelDesde ?? 60, (c.cartelDesde ?? 60) + 18) : 0;
  const fuera = tramo(f, dur - 12, dur, sale);
  return (
    <div style={{ position: "absolute", left: COL.x, top: arriba, width: COL.ancho, opacity: 1 - fuera, translate: `${-30 * fuera}px 0px` }}>
      <div style={{ opacity: chip, translate: `${(1 - chip) * -24}px 0px` }}>
        <Chip texto={c.chip} />
      </div>
      <div style={{ marginTop: 20, fontFamily: JAKARTA, fontWeight: 800, fontSize: 60, lineHeight: 1.08, letterSpacing: "-0.015em", color: C.blanco, opacity: tit, translate: `${(1 - tit) * -40}px 0px` }}>
        <ConVerde texto={c.titulo} />
      </div>
      {c.apoyo && (
        <div style={{ marginTop: 24, fontFamily: NUNITO, fontWeight: 600, fontSize: 30, lineHeight: 1.38, color: C.apoyo, opacity: apo, translate: `0px ${(1 - apo) * 16}px` }}>
          <ConVerde texto={c.apoyo} />
        </div>
      )}
      {c.cartel && (
        <div
          style={{
            marginTop: 30,
            padding: "20px 24px",
            borderRadius: 20,
            backgroundColor: "rgba(78,193,72,0.12)",
            border: "2px solid rgba(78,193,72,0.7)",
            fontFamily: NUNITO,
            fontWeight: 700,
            fontSize: 27,
            lineHeight: 1.36,
            color: C.blanco,
            opacity: cartel,
            translate: `0px ${(1 - cartel) * 18}px`,
          }}
        >
          <ConVerde texto={c.cartel} />
        </div>
      )}
    </div>
  );
};

// Placa de capítulo (2 s): número grande y título.
export const ChapterCard: React.FC<{ numero: string; titulo: string; dur: number }> = ({ numero, titulo, dur }) => {
  const f = useCurrentFrame();
  const n = tramo(f, 2, 18);
  const t = tramo(f, 8, 26);
  const linea = tramo(f, 10, 30);
  const fuera = tramo(f, dur - 12, dur, sale);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: 1 - fuera, scale: String(1 + 0.03 * fuera) }}>
      <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 150, lineHeight: 1, color: C.verde, opacity: n, translate: `0px ${(1 - n) * 30}px` }}>{numero}</div>
      <div style={{ marginTop: 22, width: 120 * linea, height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.5)" }} />
      <div style={{ marginTop: 30, fontFamily: JAKARTA, fontWeight: 800, fontSize: 76, letterSpacing: "-0.015em", color: C.blanco, textAlign: "center", opacity: t, translate: `0px ${(1 - t) * 24}px` }}>
        <ConVerde texto={titulo} />
      </div>
    </div>
  );
};
