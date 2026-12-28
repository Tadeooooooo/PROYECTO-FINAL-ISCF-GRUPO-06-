import React from "react";
import { Composition } from "remotion";
import { Textos } from "./Textos";
import { TOTAL } from "./guion";

export const Root: React.FC = () => <Composition id="Textos" component={Textos} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />;
