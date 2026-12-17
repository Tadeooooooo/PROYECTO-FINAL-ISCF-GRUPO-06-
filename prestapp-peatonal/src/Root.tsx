import React from "react";
import { Composition } from "remotion";
import { Capa } from "./Capa";
import { DURACION_S, FPS } from "./guion";

// Misma resolución que el original (1080x1920) y la duración exacta del video.
export const RemotionRoot: React.FC = () => (
  <Composition id="Capa" component={Capa} durationInFrames={Math.ceil(DURACION_S * FPS)} fps={FPS} width={1080} height={1920} />
);
