// Un still por escena del TikTok "¿Qué es Prestapp?" → out/stills/*.png (para revisar antes del render final).
// Uso: [NAVEGADOR=<chrome>] node scripts/stills-tiktok.mjs
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const browserExecutable = process.env.NAVEGADOR || null;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "TikTokQueEsPrestapp", browserExecutable });
fs.mkdirSync("out/stills", { recursive: true });
for (const s of composition.props.stills) {
  await renderStill({ composition, serveUrl, frame: s.frame, output: `out/stills/${s.nombre}.png`, browserExecutable, imageFormat: "png" });
  process.stdout.write(`${s.nombre} `);
}
console.log(`\nlisto · ${composition.durationInFrames} cuadros (${(composition.durationInFrames / composition.fps).toFixed(1)} s)`);
