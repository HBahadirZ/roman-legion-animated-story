// Renders review stills: for each scene, one frame shortly after every Nth sentence starts.
// Usage: node scripts/stills.mjs [sceneId ...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const timing = JSON.parse(readFileSync("src/timing.json", "utf8"));
const only = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
mkdirSync("out/stills", { recursive: true });

for (const id of Object.keys(timing)) {
  if (only.length && !only.includes(id)) continue;
  const comp = await selectComposition({ serveUrl, id: `Scene-${id}`, inputProps: { id } });
  const frames = timing[id].sentences.map((s, i) => ({ i, fr: Math.round(s.start * 30) + 40 }));
  for (const { i, fr } of frames) {
    const frame = Math.min(fr, comp.durationInFrames - 1);
    await renderStill({
      composition: comp,
      serveUrl,
      frame,
      output: `out/stills/${id}-${String(i).padStart(2, "0")}.png`,
      inputProps: { id },
      scale: 0.5,
    });
  }
  console.log("done", id);
}
