import { createContext, useContext } from "react";
import { interpolate, Easing, useCurrentFrame } from "remotion";
import timingJson from "../timing.json";

export const FPS = 30;
// Breathing room after each scene's narration
export const SCENE_TAIL = 12;

type SceneTiming = {
  duration: number;
  sentences: { text: string; start: number; end: number }[];
  words: { w: string; s: number; e: number }[];
};

export const TIMING = timingJson as Record<string, SceneTiming>;
export const SCENE_IDS = Object.keys(TIMING);

export const sceneFrames = (id: string, extraTail = 0) =>
  Math.ceil(TIMING[id].duration * FPS) + SCENE_TAIL + extraTail;

export const SceneCtx = createContext("s01");

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Scene-local timing helpers: `sen(k)` is the frame sentence k starts, `at(word, nth)` the frame
// the nth occurrence of a word (prefix match) starts.
export const useScene = () => {
  const id = useContext(SceneCtx);
  const f = useCurrentFrame();
  const t = TIMING[id];
  const sen = (k: number) => Math.round((t.sentences[Math.min(k, t.sentences.length - 1)]?.start ?? 0) * FPS);
  const at = (word: string, nth = 0) => {
    const target = norm(word);
    let count = 0;
    for (const w of t.words) {
      if (norm(w.w).startsWith(target)) {
        if (count === nth) return Math.round(w.s * FPS);
        count++;
      }
    }
    throw new Error(`Word "${word}" #${nth} not found in ${id}`);
  };
  const end = Math.ceil(t.duration * FPS) + SCENE_TAIL;
  return { f, sen, at, end, id };
};

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const BACK = Easing.out(Easing.back(1.8));

// 0 → 1 between `start` and `start + dur`
export const prog = (f: number, start: number, dur = 15, easing = OUT) =>
  interpolate(f, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const popIn = (f: number, start: number, dur = 14) => prog(f, start, dur, BACK);

// Visible window with fade in/out: 0 before start, 1 inside, 0 after stop
export const win = (f: number, start: number, stop: number, fade = 10) =>
  interpolate(f, [start, start + fade, stop - fade, stop], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

// Deterministic pseudo-random in [0, 1)
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
