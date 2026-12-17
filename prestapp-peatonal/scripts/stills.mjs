// Cuadros de revisión: renderiza la capa transparente en los segundos pedidos → out/capa/t<seg>.png
// Uso: NAVEGADOR=<chrome> node scripts/stills.mjs 2.5 6 11.2 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const browserExecutable = process.env.NAVEGADOR || null;
const segundos = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Capa", browserExecutable });
fs.mkdirSync("out/capa", { recursive: true });
for (const s of segundos) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * composition.fps));
  await renderStill({ composition, serveUrl, frame, output: `out/capa/t${s}.png`, browserExecutable, imageFormat: "png" });
  process.stdout.write(`${s} `);
}
console.log("listo");
