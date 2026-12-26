// Builds src/timing.json from the ElevenLabs Scribe word timestamps in words/<scene>.json.
// Run: node --experimental-strip-types scripts/timing.ts
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { SCENES, splitSentences } from "../src/scriptData.ts";

type Word = { text: string; type: string; start: number; end: number };

const probeDuration = (file: string): number =>
  Number(
    execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file])
      .toString()
      .trim(),
  );

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const out: Record<string, unknown> = {};

for (const scene of SCENES) {
  const duration = probeDuration(`public/vo/${scene.id}.mp3`);
  const words = (JSON.parse(readFileSync(`words/${scene.id}.json`, "utf8")).words as Word[]).filter(
    (w) => w.type === "word",
  );
  const sentences = splitSentences(scene.text);

  // Walk script tokens and transcript words in lockstep; tolerate small mismatches by
  // matching on normalized text within a short look-ahead window.
  let wi = 0;
  const result = sentences.map((text) => {
    const tokens = text.split(/\s+/);
    let first: Word | undefined;
    let last: Word | undefined;
    for (const tok of tokens) {
      const target = norm(tok);
      let found = -1;
      for (let k = wi; k < Math.min(words.length, wi + 4); k++) {
        if (norm(words[k].text) === target) {
          found = k;
          break;
        }
      }
      const idx = found >= 0 ? found : Math.min(wi, words.length - 1);
      first ??= words[idx];
      last = words[idx];
      wi = idx + 1;
    }
    return { text, start: first!.start, end: last!.end };
  });

  out[scene.id] = {
    duration,
    sentences: result,
    words: words.map((w) => ({ w: w.text, s: w.start, e: w.end })),
  };
  console.log(scene.id, duration, result.map((r) => r.start).join(","));
}

writeFileSync("src/timing.json", JSON.stringify(out));
