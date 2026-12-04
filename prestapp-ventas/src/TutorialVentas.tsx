import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, getStaticFiles, Sequence, staticFile } from "remotion";
import { Fondo } from "./componentes/Base";
import { Capitulo, CRUCE, duracionCapitulo, PLACA, type PasoEscena } from "./escenas/Capitulo";
import { cap01, cap02, cap03, cap04, cap05, cap06 } from "./escenas/Capitulos";
import { Cierre, Portada } from "./escenas/IntroCierre";

// Orden del video: cada bloque es un <Sequence> separado, así se puede reordenar o recortar fácil.
type Bloque = { id: string; dur: number; render: () => React.ReactNode; pasos?: PasoEscena[] };
const cap = (id: string, numero: string, titulo: string, pasos: PasoEscena[], dispositivo: "web" | "celular" = "web"): Bloque => ({
  id,
  dur: duracionCapitulo(pasos),
  pasos,
  render: () => <Capitulo numero={numero} titulo={titulo} pasos={pasos} dispositivo={dispositivo} />,
});

const INTRO = 165;
const CIERRE = 165;
export const BLOQUES: Bloque[] = [
  { id: "Intro", dur: INTRO, render: () => <Portada animada dur={INTRO} /> },
  cap("01 Nueva venta", "01", "Nueva *venta*", cap01),
  cap("02 Validación", "02", "El cliente *valida* desde su celular", cap02, "celular"),
  cap("03 Confirmá la venta", "03", "Confirmá la *venta*", cap03),
  cap("04 Apertura de cuenta", "04", "Apertura de *cuenta*", cap04),
  cap("05 Mis ventas", "05", "Mis *ventas*", cap05),
  cap("06 Simulador", "06", "*Simulador*", cap06),
  { id: "Cierre", dur: CIERRE, render: () => <Cierre /> },
];
export const DURACION_TOTAL = BLOQUES.reduce((a, b) => a + b.dur, 0);

// Un cuadro por escena (para revisar con stills): placa de cada capítulo y el final de cada paso.
export const ESCENAS: { nombre: string; frame: number }[] = (() => {
  const r: { nombre: string; frame: number }[] = [];
  let desde = 0;
  for (const b of BLOQUES) {
    const slug = b.id.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_");
    if (!b.pasos) r.push({ nombre: slug, frame: desde + b.dur - 40 });
    else {
      r.push({ nombre: `${slug}_00_placa`, frame: desde + 40 });
      let t = desde + PLACA;
      b.pasos.forEach((p, i) => {
        r.push({ nombre: `${slug}_${String(i + 1).padStart(2, "0")}`, frame: t + p.dur - 34 });
        t += p.dur - CRUCE;
      });
    }
    desde += b.dur;
  }
  return r;
})();

// Música opcional: si existe public/music.mp3 suena bajito; si no, el render sigue igual.
const hayMusica = () => getStaticFiles().some((f) => f.name === "music.mp3");

export const TutorialVentas: React.FC<{ escenas?: { nombre: string; frame: number }[] }> = () => {
  let desde = 0;
  return (
    <AbsoluteFill>
      <Fondo />
      {BLOQUES.map((b) => {
        const s = (
          <Sequence key={b.id} name={b.id} from={desde} durationInFrames={b.dur}>
            {b.render()}
          </Sequence>
        );
        desde += b.dur;
        return s;
      })}
      {hayMusica() && <Audio src={staticFile("music.mp3")} volume={(f) => 0.18 * Math.min(1, f / 30, (DURACION_TOTAL - f) / 45)} />}
    </AbsoluteFill>
  );
};

export const PortadaFija: React.FC = () => (
  <AbsoluteFill>
    <Fondo />
    <Portada />
  </AbsoluteFill>
);
