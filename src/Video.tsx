import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { C, HAND } from "./lib/theme";
import { FPS, SceneCtx, TIMING, sceneFrames } from "./lib/timing";
import { S01, S02, S03, S04 } from "./scenes/ScenesA";
import { S05, S06, S07, S08 } from "./scenes/ScenesB";
import { S09, S10, S11 } from "./scenes/ScenesC";

export const END_CARD = 150;

const SCENE_LIST: { id: string; C: React.FC; extra?: number }[] = [
  { id: "s01", C: S01 },
  { id: "s02", C: S02 },
  { id: "s03", C: S03 },
  { id: "s04", C: S04 },
  { id: "s05", C: S05 },
  { id: "s06", C: S06 },
  { id: "s07", C: S07 },
  { id: "s08", C: S08 },
  { id: "s09", C: S09 },
  { id: "s10", C: S10 },
  { id: "s11", C: S11, extra: END_CARD },
];

export const totalFrames = () => SCENE_LIST.reduce((a, s) => a + sceneFrames(s.id, s.extra ?? 0), 0);

// Word groups of up to 7 words, broken at punctuation, shown with the spoken word highlighted
const groupWords = (id: string) => {
  const words = TIMING[id].words;
  const groups: { start: number; end: number; words: typeof words }[] = [];
  let cur: typeof words = [];
  words.forEach((w, i) => {
    cur.push(w);
    const punct = /[.,!?:;"]$/.test(w.w) || w.w.endsWith("...");
    if ((punct && cur.length >= 2) || cur.length >= 7 || i === words.length - 1) {
      groups.push({ start: cur[0].s, end: cur[cur.length - 1].e, words: cur });
      cur = [];
    }
  });
  return groups;
};

const Captions: React.FC<{ id: string }> = ({ id }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const groups = React.useMemo(() => groupWords(id), [id]);
  const g = groups.find((gr, i) => t >= gr.start - 0.05 && t < (groups[i + 1]?.start ?? gr.end + 0.4) - 0.05);
  if (!g || t > g.end + 0.6) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 26 }}>
      <div
        style={{
          fontFamily: HAND,
          fontSize: 50,
          lineHeight: 1.1,
          background: "rgba(31,27,23,0.78)",
          color: "#F3EBDD",
          padding: "8px 26px 10px",
          borderRadius: 16,
          maxWidth: 1500,
          textAlign: "center",
        }}
      >
        {g.words.map((w, i) => (
          <span key={i} style={{ color: t >= w.s && t < w.e + 0.08 ? C.gold : undefined }}>
            {w.w}
            {i < g.words.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <Series>
      {SCENE_LIST.map(({ id, C: Scene, extra }) => (
        <Series.Sequence key={id} name={id} durationInFrames={sceneFrames(id, extra ?? 0)}>
          <SceneCtx.Provider value={id}>
            <Scene />
            <Captions id={id} />
            <Audio src={staticFile(`vo/${id}.mp3`)} />
          </SceneCtx.Provider>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

// Standalone wrapper so a single scene can be previewed with its own timeline
export const SingleScene: React.FC<{ id: string }> = ({ id }) => {
  const entry = SCENE_LIST.find((s) => s.id === id)!;
  const Scene = entry.C;
  return (
    <SceneCtx.Provider value={id}>
      <Scene />
      <Captions id={id} />
      <Audio src={staticFile(`vo/${id}.mp3`)} />
    </SceneCtx.Provider>
  );
};

export const sceneDuration = (id: string) =>
  sceneFrames(id, SCENE_LIST.find((s) => s.id === id)?.extra ?? 0);
