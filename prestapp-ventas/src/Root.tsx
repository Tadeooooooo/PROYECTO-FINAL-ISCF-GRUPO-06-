import React from "react";
import { Composition, Still } from "remotion";
import { ALTO, ANCHO, FPS } from "./estilo";
import { DURACION_TOTAL, ESCENAS, PortadaFija, TutorialVentas } from "./TutorialVentas";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TutorialVentas" component={TutorialVentas} durationInFrames={DURACION_TOTAL} fps={FPS} width={ANCHO} height={ALTO} defaultProps={{ escenas: ESCENAS }} />
    <Still id="Portada" component={PortadaFija} width={ANCHO} height={ALTO} />
  </>
);
