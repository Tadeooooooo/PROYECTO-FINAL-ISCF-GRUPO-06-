import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Leyenda, LogoPastilla } from "../componentes/Base";
import { camaraEn, ClickRipple, Cursor, type Cam, type Paso as PasoCursor } from "../componentes/Interaccion";
import { BrowserFrame, CEL, PhoneFrame } from "../componentes/Marcos";
import { ChapterCard, StepCaption, type Caption } from "../componentes/Textos";
import { mezclar } from "../componentes/AppUI";
import { APP, NAV, NAV_ALTO, tramo } from "../estilo";

export const PLACA = 60; // placa de capítulo: 2 s
export const CRUCE = 12; // fundido entre pasos

export type PasoEscena = {
  dur: number;
  caption: Caption;
  pantalla?: (f: number) => React.ReactNode; // pantalla de la app (navegador o celular)
  cam?: Cam[];
  cursor?: PasoCursor[];
  toques?: { x: number; y: number; en: number }[]; // celular: toques con el dedo
  barraAzul?: boolean; // celular: color de la barra del navegador
  derecha?: (f: number) => React.ReactNode; // pasos sin pantalla: contenido a la derecha
  montos?: boolean; // muestra la leyenda "Datos y montos de ejemplo"
};

export const duracionPasos = (pasos: PasoEscena[]) => pasos.reduce((a, p) => a + p.dur, 0) - CRUCE * (pasos.length - 1);
export const duracionCapitulo = (pasos: PasoEscena[]) => PLACA + duracionPasos(pasos);

const inicios = (pasos: PasoEscena[]) => {
  const r: number[] = [];
  let t = 0;
  for (const p of pasos) {
    r.push(t);
    t += p.dur - CRUCE;
  }
  return r;
};

// Celular a la derecha.
const CEL_X = 1270;
const CEL_Y = 120;
const CEL_ALTO = 840;

const CapaPaso: React.FC<{ p: PasoEscena; ancho: number; alto: number; celular?: boolean; primero: boolean }> = ({ p, ancho, alto, celular, primero }) => {
  const f = useCurrentFrame();
  const op = primero ? 1 : tramo(f, 0, CRUCE);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: ancho, height: alto, transformOrigin: "0 0", transform: p.cam ? camaraEn(p.cam, f, ancho, alto) : undefined }}>
        {p.pantalla?.(f)}
        {p.cursor && !celular && <Cursor pasos={p.cursor} />}
        {celular && p.toques?.map((t, i) => <ClickRipple key={i} x={t.x} y={t.y} en={t.en} escala={0.8} />)}
      </div>
    </AbsoluteFill>
  );
};

export const Capitulo: React.FC<{ numero: string; titulo: string; pasos: PasoEscena[]; dispositivo: "web" | "celular" }> = ({ numero, titulo, pasos, dispositivo }) => {
  const f = useCurrentFrame();
  const ini = inicios(pasos);
  const dur = duracionPasos(pasos);
  const fp = f - PLACA; // tiempo dentro de los pasos
  // Hasta qué paso hay pantalla (los pasos con "derecha" van sin navegador ni celular).
  const conPantalla = pasos.map((p) => !!p.pantalla);
  const ultimoConPantalla = conPantalla.lastIndexOf(true);
  const finPantalla = ultimoConPantalla < 0 ? 0 : ini[ultimoConPantalla] + pasos[ultimoConPantalla].dur;
  const saleDispositivo = finPantalla >= dur ? dur - 14 : finPantalla - CRUCE;
  let actual = 0;
  ini.forEach((s, i) => {
    if (fp >= s) actual = i;
  });
  const leyenda = pasos[actual]?.montos ? tramo(fp, ini[actual], ini[actual] + 14) * (1 - tramo(fp, saleDispositivo, saleDispositivo + 10)) : 0;
  const anchoPantalla = dispositivo === "web" ? APP.ancho : CEL.ancho;
  const altoPantalla = dispositivo === "web" ? APP.alto : CEL.alto - 108;
  const capas = pasos.map((p, i) =>
    p.pantalla ? (
      <Sequence key={i} name={`Paso ${i + 1}`} from={ini[i]} durationInFrames={p.dur} layout="none">
        <CapaPaso p={p} ancho={anchoPantalla} alto={altoPantalla} celular={dispositivo === "celular"} primero={i === 0} />
      </Sequence>
    ) : null,
  );
  const azul = (() => {
    const p = pasos[actual];
    const prev = pasos[actual - 1];
    const a = p?.barraAzul ? 1 : 0;
    const b = prev?.barraAzul ? 1 : 0;
    return b + (a - b) * tramo(fp, ini[actual], ini[actual] + CRUCE);
  })();
  return (
    <AbsoluteFill>
      <Sequence name="Placa" durationInFrames={PLACA}>
        <ChapterCard numero={numero} titulo={titulo} dur={PLACA} />
      </Sequence>
      <Sequence name="Pasos" from={PLACA} durationInFrames={dur}>
        <AbsoluteFill>
          {ultimoConPantalla >= 0 &&
            (dispositivo === "web" ? (
              <BrowserFrame entra={0} sale={saleDispositivo}>
                {capas}
              </BrowserFrame>
            ) : (
              <PhoneFrame x={CEL_X} y={CEL_Y} alto={CEL_ALTO} entra={0} sale={saleDispositivo} colorBarra={mezclar("#6E6E73", "#2128A6", azul)}>
                {capas}
              </PhoneFrame>
            ))}
          {pasos.map((p, i) => (
            <Sequence key={i} name={`Texto ${i + 1}`} from={ini[i]} durationInFrames={p.dur} layout="none">
              <StepCaption c={p.caption} dur={p.dur} />
              {p.derecha && <AbsoluteFill>{p.derecha(0)}</AbsoluteFill>}
            </Sequence>
          ))}
          <Leyenda x={dispositivo === "web" ? NAV.x : CEL_X - 300} y={dispositivo === "web" ? NAV.y + NAV.barra + NAV_ALTO + 22 : CEL_Y + CEL_ALTO + 14} ancho={dispositivo === "web" ? NAV.ancho : 600} v={leyenda} />
        </AbsoluteFill>
      </Sequence>
      <LogoPastilla ancho={150} style={{ position: "absolute", left: 64, top: 48 }} />
    </AbsoluteFill>
  );
};
