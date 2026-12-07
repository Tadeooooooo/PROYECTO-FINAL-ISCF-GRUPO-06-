import React from "react";
import { Composition, Still } from "remotion";
import { ALTO, ANCHO, FPS } from "./estilo";
import { PortadaReel } from "./reel/PortadaReel";
import { DURACION_REEL, ESCENAS_REEL, REEL, ReelVentas } from "./reel/ReelVentas";
import { DURACION_TOTAL, ESCENAS, PortadaFija, TutorialVentas } from "./TutorialVentas";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TutorialVentas" component={TutorialVentas} durationInFrames={DURACION_TOTAL} fps={FPS} width={ANCHO} height={ALTO} defaultProps={{ escenas: ESCENAS }} />
    <Composition id="ReelVentas" component={ReelVentas} durationInFrames={DURACION_REEL} fps={FPS} width={REEL.ancho} height={REEL.alto} defaultProps={{ escenas: ESCENAS_REEL }} />
    <Still id="PortadaReel" component={PortadaReel} width={1080} height={1920} />
    <Still id="Portada" component={PortadaFija} width={ANCHO} height={ALTO} />
  </>
);
