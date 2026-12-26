import React from "react";
import { C, HAND, MARKER, STROKE } from "./theme";
import { popIn, prog, rand } from "./timing";

// ---------- layout wrappers ----------

export const Pop: React.FC<{
  f: number;
  at: number;
  x: number;
  y: number;
  dur?: number;
  out?: number;
  children: React.ReactNode;
}> = ({ f, at, x, y, dur = 14, out, children }) => {
  let s = popIn(f, at, dur);
  if (out !== undefined) s *= 1 - prog(f, out, 10);
  if (s <= 0.001) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
};

export const Fade: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) =>
  o <= 0.001 ? null : <g opacity={Math.min(1, o)}>{children}</g>;

// ---------- text ----------

export const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  font?: "hand" | "marker";
  anchor?: "start" | "middle" | "end";
  rotate?: number;
  outline?: string;
  children: React.ReactNode;
}> = ({ x, y, size = 48, color = C.ink, font = "hand", anchor = "middle", rotate = 0, outline, children }) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={color}
    fontFamily={font === "hand" ? HAND : MARKER}
    textAnchor={anchor}
    dominantBaseline="middle"
    transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    stroke={outline}
    strokeWidth={outline ? size / 7 : undefined}
    paintOrder="stroke"
    strokeLinejoin="round"
  >
    {children}
  </text>
);

// Text that types out character by character
export const TypeTxt: React.FC<React.ComponentProps<typeof Txt> & { f: number; at: number; cps?: number; text: string }> = ({
  f,
  at,
  cps = 30,
  text,
  ...rest
}) => {
  const n = Math.max(0, Math.floor(((f - at) / 30) * cps));
  if (n <= 0) return null;
  return <Txt {...rest}>{text.slice(0, n)}</Txt>;
};

// A rubber-stamp style label that slams in
export const Stamp: React.FC<{ f: number; at: number; x: number; y: number; text: string; color?: string; size?: number; rotate?: number }> = ({
  f,
  at,
  x,
  y,
  text,
  color = C.roman,
  size = 80,
  rotate = -6,
}) => {
  const p = prog(f, at, 8);
  if (p <= 0) return null;
  const s = 1.8 - 0.8 * p;
  const w = text.length * size * 0.62 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} opacity={p}>
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.5} rx={12} fill="none" stroke={color} strokeWidth={7} />
      <Txt x={0} y={4} size={size} color={color} font="marker">
        {text}
      </Txt>
    </g>
  );
};

// ---------- line drawing ----------

export const DrawPath: React.FC<{
  d: string;
  p: number;
  stroke?: string;
  width?: number;
  fill?: string;
  dash?: string;
}> = ({ d, p, stroke = C.ink, width = STROKE, fill = "none", dash }) =>
  p <= 0 ? null : (
    <path
      d={d}
      pathLength={1}
      fill={fill}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash ?? "1 1"}
      strokeDashoffset={dash ? undefined : 1 - p}
    />
  );

// ---------- scenery ----------

export const Ground: React.FC<{ y?: number; color?: string; fill?: string }> = ({ y = 820, color = C.ink, fill }) => (
  <g>
    {fill ? <rect x={-50} y={y} width={2020} height={1080 - y + 50} fill={fill} /> : null}
    <path
      d={`M -20 ${y} Q 480 ${y - 6} 960 ${y} T 1940 ${y}`}
      fill="none"
      stroke={color}
      strokeWidth={STROKE}
      strokeLinecap="round"
    />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; fill?: string; stroke?: string }> = ({
  x,
  y,
  s = 1,
  fill = C.germanDark,
  stroke = C.ink,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-60} stroke={C.wood} strokeWidth={12} />
    <path d="M -70 -50 L 0 -170 L 70 -50 Z" fill={fill} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -55 -120 L 0 -230 L 55 -120 Z" fill={fill} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -40 -185 L 0 -280 L 40 -185 Z" fill={fill} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

export const Forest: React.FC<{ y: number; count?: number; seed?: number; fill?: string; stroke?: string; scale?: number; x0?: number; x1?: number }> = ({
  y,
  count = 10,
  seed = 1,
  fill,
  stroke,
  scale = 1,
  x0 = -40,
  x1 = 1960,
}) => (
  <g>
    {Array.from({ length: count }).map((_, i) => (
      <Tree
        key={i}
        x={x0 + ((x1 - x0) * (i + 0.5)) / count + (rand(seed + i) - 0.5) * 60}
        y={y + rand(seed * 7 + i) * 20}
        s={scale * (0.8 + rand(seed * 3 + i) * 0.45)}
        fill={fill}
        stroke={stroke}
      />
    ))}
  </g>
);

export const Rain: React.FC<{ f: number; n?: number; color?: string; opacity?: number; slant?: number }> = ({
  f,
  n = 140,
  color = "#B9C6D6",
  opacity = 0.7,
  slant = -12,
}) => (
  <g opacity={opacity} stroke={color} strokeWidth={3} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const speed = 38 + rand(i) * 18;
      const x = rand(i * 3.3) * 2100 - 90;
      const y = ((rand(i * 7.7) * 1200 + f * speed) % 1200) - 100;
      return <line key={i} x1={x} y1={y} x2={x + slant} y2={y + 40} />;
    })}
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} stroke={C.ink} strokeWidth={5} />
    <circle r={r * 0.62} fill="none" stroke="#A97A17" strokeWidth={3} />
  </g>
);

export const Check: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = C.german }) => (
  <path
    d="M -18 0 L -4 16 L 22 -18"
    transform={`translate(${x} ${y}) scale(${s})`}
    fill="none"
    stroke={color}
    strokeWidth={9}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

export const Cross: React.FC<{ x: number; y: number; s?: number; color?: string; p?: number }> = ({ x, y, s = 1, color = C.roman, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <DrawPath d="M -30 -30 L 30 30" p={Math.min(1, p * 2)} stroke={color} width={11} />
    <DrawPath d="M 30 -30 L -30 30" p={Math.max(0, p * 2 - 1)} stroke={color} width={11} />
  </g>
);

export const House: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={120} fill="#E8D6B0" stroke={C.ink} strokeWidth={6} />
    <path d="M -115 -115 L 0 -200 L 115 -115 Z" fill={C.roman} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-22} y={-70} width={44} height={70} fill={C.wood} stroke={C.ink} strokeWidth={5} />
    <rect x={40} y={-95} width={32} height={30} fill="#9FC3D9" stroke={C.ink} strokeWidth={4} />
  </g>
);

export const Longhouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-120} width={600} height={120} fill="#B98B5B" stroke={C.ink} strokeWidth={6} />
    {[-240, -160, -80, 0, 80, 160, 240].map((xx) => (
      <line key={xx} x1={xx} y1={-120} x2={xx} y2={0} stroke="#8A6239" strokeWidth={4} />
    ))}
    <path d="M -330 -110 Q 0 -300 330 -110 Z" fill="#C9B26A" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    {[-200, -100, 0, 100, 200].map((xx) => (
      <line key={xx} x1={xx} y1={-130} x2={xx * 0.9} y2={-185} stroke="#A68F4C" strokeWidth={4} />
    ))}
    <rect x={-25} y={-80} width={50} height={80} fill="#5A3A20" stroke={C.ink} strokeWidth={5} />
  </g>
);

export const Cow: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1 }> = ({ x, y, s = 1, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
    <ellipse cx={0} cy={-62} rx={62} ry={34} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
    <ellipse cx={-18} cy={-70} rx={16} ry={12} fill={C.ink} />
    <ellipse cx={22} cy={-56} rx={12} ry={10} fill={C.ink} />
    {[-40, -20, 24, 44].map((lx) => (
      <line key={lx} x1={lx} y1={-36} x2={lx} y2={0} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    ))}
    <ellipse cx={74} cy={-78} rx={22} ry={18} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
    <path d="M 64 -94 L 58 -108 M 84 -94 L 90 -108" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    <circle cx={80} cy={-82} r={3} fill={C.ink} />
    <path d="M -62 -66 q -16 10 -12 28" fill="none" stroke={C.ink} strokeWidth={4} />
  </g>
);

export const Mule: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; packed?: boolean }> = ({ x, y, s = 1, face = 1, packed = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
    <ellipse cx={0} cy={-70} rx={58} ry={30} fill="#8E7B67" stroke={C.ink} strokeWidth={5} />
    {[-36, -18, 22, 40].map((lx) => (
      <line key={lx} x1={lx} y1={-46} x2={lx} y2={0} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    ))}
    <path d="M 46 -86 L 70 -120 L 92 -112 L 74 -78 Z" fill="#8E7B67" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 70 -120 L 64 -150 M 78 -120 L 82 -150" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    <circle cx={80} cy={-110} r={3} fill={C.ink} />
    {packed ? (
      <g>
        <rect x={-40} y={-118} width={36} height={30} rx={5} fill="#C9A46A" stroke={C.ink} strokeWidth={4} />
        <rect x={0} y={-112} width={30} height={24} rx={5} fill="#A3B18A" stroke={C.ink} strokeWidth={4} />
      </g>
    ) : null}
  </g>
);

export const Tent: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 L 0 -110 L 80 0 Z" fill="#B48A5E" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -110 L -18 0 L 18 0 Z" fill="#7B5837" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export const Wagon: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-90} y={-90} width={180} height={50} fill={C.wood} stroke={C.ink} strokeWidth={5} />
    <path d="M -80 -90 Q 0 -170 80 -90" fill="#E8DCC2" stroke={C.ink} strokeWidth={5} />
    {[-55, 55].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-30} r={30} fill="none" stroke={C.ink} strokeWidth={6} />
        <line x1={wx - 30} y1={-30} x2={wx + 30} y2={-30} stroke={C.ink} strokeWidth={4} />
        <line x1={wx} y1={-60} x2={wx} y2={0} stroke={C.ink} strokeWidth={4} />
      </g>
    ))}
  </g>
);

export const Horse: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; phase?: number }> = ({ x, y, s = 1, face = 1, phase = 0 }) => {
  const a = Math.sin(phase) * 25;
  const leg = (lx: number, ang: number) => (
    <line
      x1={lx}
      y1={-60}
      x2={lx + Math.sin((ang * Math.PI) / 180) * 62}
      y2={-60 + Math.cos((ang * Math.PI) / 180) * 62}
      stroke={C.ink}
      strokeWidth={7}
      strokeLinecap="round"
    />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      {leg(-50, a)}
      {leg(-34, -a)}
      {leg(44, -a)}
      {leg(60, a)}
      <ellipse cx={4} cy={-86} rx={76} ry={34} fill="#6E4B30" stroke={C.ink} strokeWidth={5} />
      <path d="M 60 -100 L 100 -160 L 130 -150 L 96 -96 Z" fill="#6E4B30" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -72 -96 q -30 10 -26 50" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={112} cy={-148} r={3.5} fill={C.ink} />
    </g>
  );
};

// Iris / lens frame used for the "two lenses" motif
export const LensRing: React.FC<{ cx: number; cy: number; r: number; color?: string; width?: number }> = ({
  cx,
  cy,
  r,
  color = C.ink,
  width = 14,
}) => <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={width} />;

export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail?: "left" | "right" }> = ({ x, y, w, h, tail = "left" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
    <path
      d={tail === "left" ? `M ${-w / 4} ${h / 2 - 3} L ${-w / 4 - 40} ${h / 2 + 50} L ${-w / 4 + 30} ${h / 2 - 3} Z` : `M ${w / 4} ${h / 2 - 3} L ${w / 4 + 40} ${h / 2 + 50} L ${w / 4 - 30} ${h / 2 - 3} Z`}
      fill="#FFFFFF"
      stroke={C.ink}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <rect x={-w / 2 + 3} y={h / 2 - 12} width={w - 6} height={10} fill="#FFFFFF" />
  </g>
);

export const Heart: React.FC<{ x: number; y: number; s?: number; crack?: number }> = ({ x, y, s = 1, crack = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill={C.roman} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    {crack > 0 ? <DrawPath d="M 0 -30 L -8 -12 L 8 0 L -4 14 L 2 28" p={crack} stroke={C.ink} width={5} /> : null}
  </g>
);
