import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./theme";

// Full-frame SVG canvas with a paper background and a slow push-in so no shot is ever static.
export const Stage: React.FC<{
  bg?: string;
  zoom?: [number, number];
  origin?: [number, number];
  dur: number;
  children: React.ReactNode;
}> = ({ bg = C.paper, zoom = [1, 1.06], origin = [960, 540], dur, children }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], zoom, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ overflow: "hidden" }}>
        <g transform={`translate(${origin[0]} ${origin[1]}) scale(${z}) translate(${-origin[0]} ${-origin[1]})`}>
          {children}
        </g>
      </svg>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(60,40,20,0.22) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// A layer that is only shown inside [from, to) with short crossfades, so a scene can be built
// from several "shots".
export const Shot: React.FC<{ f: number; from: number; to: number; fade?: number; children: React.ReactNode }> = ({
  f,
  from,
  to,
  fade = 8,
  children,
}) => {
  if (f < from - 1 || f >= to + fade) return null;
  const o = interpolate(f, [from, from + fade, to, to + fade], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <g opacity={o}>{children}</g>;
};
