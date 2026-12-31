import React from "react";
import { Composition } from "remotion";
import { Cierre, DURACION } from "./Cierre";

export const Root: React.FC = () => <Composition id="Cierre" component={Cierre} width={1080} height={1920} fps={30} durationInFrames={DURACION} />;
