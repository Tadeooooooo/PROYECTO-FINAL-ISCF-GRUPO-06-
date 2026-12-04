// Stills de revisión: un cuadro por escena (lista que expone la composición) → out/stills/*.png
// Uso: NAVEGADOR=<chrome> node scripts/stills.mjs [filtro]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const browserExecutable = process.env.NAVEGADOR || null;
const filtro = process.argv[2] || "";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "TutorialVentas", browserExecutable });
fs.mkdirSync("out/stills", { recursive: true });
for (const e of composition.props.escenas.filter((e) => e.nombre.includes(filtro))) {
  await renderStill({ composition, serveUrl, frame: e.frame, output: `out/stills/${e.nombre}.png`, browserExecutable, imageFormat: "png" });
  process.stdout.write(`${e.nombre} `);
}
console.log(`\nlisto · duración total ${composition.durationInFrames} cuadros (${(composition.durationInFrames / 30).toFixed(1)} s)`);
