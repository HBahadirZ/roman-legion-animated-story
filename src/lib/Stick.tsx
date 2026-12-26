import React from "react";
import { C, STROKE } from "./theme";

// Angles are degrees from straight down; positive swings toward the direction the figure faces.
// Knee and elbow angles are relative to the upper limb.
export type Pose = {
  la: number; // back (left) shoulder
  le: number; // back elbow
  ra: number; // front (right) shoulder
  re: number; // front elbow
  ll: number; // back hip
  lk: number; // back knee
  rl: number; // front hip
  rk: number; // front knee
  lean?: number; // torso lean forward
};

type PoseName = "stand" | "shieldUp" | "oath" | "cheer" | "point" | "hold" | "sit" | "kneel" | "burdened" | "shrug";

export const POSES: Record<PoseName, Pose> = {
  stand: { la: -8, le: 6, ra: 8, re: 6, ll: -6, lk: 0, rl: 6, rk: 0 },
  shieldUp: { la: 40, le: 50, ra: 20, re: 50, ll: -8, lk: 0, rl: 8, rk: 0 },
  oath: { la: -8, le: 6, ra: 150, re: 10, ll: -6, lk: 0, rl: 6, rk: 0 },
  cheer: { la: 160, le: 10, ra: 150, re: 10, ll: -10, lk: 0, rl: 10, rk: 0 },
  point: { la: -8, le: 6, ra: 90, re: 0, ll: -6, lk: 0, rl: 6, rk: 0 },
  hold: { la: 30, le: 60, ra: 30, re: 70, ll: -6, lk: 0, rl: 6, rk: 0 },
  sit: { la: 10, le: 40, ra: 20, re: 50, ll: 85, lk: -85, rl: 90, rk: -90 },
  kneel: { la: 10, le: 30, ra: 30, re: 40, ll: -10, lk: 100, rl: 80, rk: -80, lean: 10 },
  burdened: { la: 20, le: 70, ra: 15, re: 60, ll: -8, lk: 6, rl: 10, rk: -6, lean: 14 },
  shrug: { la: 40, le: 100, ra: 40, re: 100, ll: -6, lk: 0, rl: 6, rk: 0 },
};

export const walkPose = (phase: number, amp = 1, base: Pose = POSES.stand): Pose => {
  const s = Math.sin(phase);
  return {
    ...base,
    ll: base.ll * 0 - 26 * s * amp,
    rl: 26 * s * amp,
    lk: -Math.max(0, Math.sin(phase + 1.6)) * 38 * amp,
    rk: -Math.max(0, Math.sin(phase + 1.6 + Math.PI)) * 38 * amp,
    la: base.la + 22 * s * amp,
    ra: base.ra - 22 * s * amp,
  };
};

export const mixPose = (a: Pose, b: Pose, p: number): Pose => {
  const out = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => {
    out[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * p;
  });
  out.lean = (a.lean ?? 0) + ((b.lean ?? 0) - (a.lean ?? 0)) * p;
  return out;
};

const rad = (d: number) => (d * Math.PI) / 180;
const pt = (x: number, y: number, angle: number, len: number): [number, number] => [
  x + Math.sin(rad(angle)) * len,
  y + Math.cos(rad(angle)) * len,
];

export type Item =
  | "gladius"
  | "pilum"
  | "spear"
  | "vine"
  | "woodSword"
  | "hoe"
  | "scroll"
  | "club"
  | "eagle"
  | "torch"
  | "none";
export type Shield = "scutum" | "round" | "wicker" | "none";
export type Head = "roman" | "centurion" | "general" | "german" | "plain" | "laurel" | "hood" | "crown";

export type StickProps = {
  x: number;
  y: number;
  scale?: number;
  face?: 1 | -1;
  pose?: Pose;
  head?: Head;
  tunic?: string | null;
  cloak?: string | null;
  item?: Item;
  itemRot?: number;
  itemAngle?: number; // absolute rotation of the held item (180 = pointing up)
  shield?: Shield;
  pack?: boolean;
  color?: string;
  opacity?: number;
  eye?: "open" | "closed" | "x" | "angry" | "none";
  bob?: number;
  rotate?: number; // whole-body rotation around feet (falling)
  beard?: boolean;
  shieldDroop?: number;
};

const L = { thigh: 50, shin: 48, upper: 40, fore: 38, torso: 78, headR: 23 };

export const ItemShape: React.FC<{ item: Item; color: string }> = ({ item, color }) => {
  // Drawn pointing down the +y axis from the grip at (0, 0)
  switch (item) {
    case "gladius":
      return (
        <g>
          <line x1={0} y1={-12} x2={0} y2={4} stroke={C.wood} strokeWidth={8} strokeLinecap="round" />
          <line x1={-12} y1={4} x2={12} y2={4} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          <path d="M -6 6 L 6 6 L 5 58 L 0 70 L -5 58 Z" fill="#C9CED3" stroke={color} strokeWidth={3.5} />
        </g>
      );
    case "woodSword":
      return (
        <g>
          <line x1={0} y1={-10} x2={0} y2={70} stroke={C.wood} strokeWidth={13} strokeLinecap="round" />
          <line x1={-12} y1={6} x2={12} y2={6} stroke={C.wood} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case "pilum":
      return (
        <g>
          <line x1={0} y1={-70} x2={0} y2={60} stroke={C.wood} strokeWidth={7} strokeLinecap="round" />
          <line x1={0} y1={60} x2={0} y2={140} stroke="#8D949B" strokeWidth={4} />
          <path d="M -6 136 L 0 156 L 6 136 Z" fill="#8D949B" stroke={color} strokeWidth={2} />
        </g>
      );
    case "spear":
      return (
        <g>
          <line x1={0} y1={-90} x2={0} y2={110} stroke={C.wood} strokeWidth={7} strokeLinecap="round" />
          <path d="M -9 108 L 0 140 L 9 108 L 0 100 Z" fill="#8D949B" stroke={color} strokeWidth={3} />
        </g>
      );
    case "vine":
      return (
        <path
          d="M 0 -10 q 6 20 0 40 q -6 20 0 40"
          fill="none"
          stroke={C.wood}
          strokeWidth={7}
          strokeLinecap="round"
        />
      );
    case "club":
      return (
        <path d="M -4 -6 L 4 -6 L 10 60 Q 0 72 -10 60 Z" fill={C.wood} stroke={color} strokeWidth={3} />
      );
    case "hoe":
      return (
        <g>
          <line x1={0} y1={-60} x2={0} y2={90} stroke={C.wood} strokeWidth={7} strokeLinecap="round" />
          <path d="M 0 90 L 26 96 L 26 106 L 0 100 Z" fill="#8D949B" stroke={color} strokeWidth={3} />
        </g>
      );
    case "scroll":
      return (
        <g>
          <rect x={-8} y={0} width={16} height={46} rx={6} fill="#EFE2C2" stroke={color} strokeWidth={3} />
        </g>
      );
    case "eagle":
      return (
        <g>
          <line x1={0} y1={-130} x2={0} y2={60} stroke={C.wood} strokeWidth={7} strokeLinecap="round" />
          <g transform="translate(0,-150)">
            <path
              d="M 0 0 C -10 -10 -34 -18 -46 -6 C -30 -6 -18 2 -8 8 L 0 22 L 8 8 C 18 2 30 -6 46 -6 C 34 -18 10 -10 0 0 Z"
              fill={C.gold}
              stroke={color}
              strokeWidth={3}
            />
            <circle cx={0} cy={-4} r={6} fill={C.gold} stroke={color} strokeWidth={3} />
          </g>
          <rect x={-14} y={-128} width={28} height={8} fill={C.gold} stroke={color} strokeWidth={2} />
        </g>
      );
    case "torch":
      return (
        <g>
          <line x1={0} y1={-50} x2={0} y2={30} stroke={C.wood} strokeWidth={8} strokeLinecap="round" />
          <path d="M 0 -50 C -14 -64 -6 -80 0 -92 C 6 -80 14 -64 0 -50 Z" fill="#F0A030" />
        </g>
      );
    default:
      return null;
  }
};

export const ShieldShape: React.FC<{ shield: Shield; color: string }> = ({ shield, color }) => {
  if (shield === "scutum") {
    return (
      <g>
        <rect x={-36} y={-62} width={72} height={124} rx={14} fill={C.roman} stroke={color} strokeWidth={5} />
        <rect x={-26} y={-52} width={52} height={104} rx={8} fill="none" stroke={C.gold} strokeWidth={3} />
        <line x1={0} y1={-52} x2={0} y2={52} stroke={C.gold} strokeWidth={3} />
        <circle cx={0} cy={0} r={11} fill={C.gold} stroke={color} strokeWidth={3} />
      </g>
    );
  }
  if (shield === "round") {
    return (
      <g>
        <ellipse cx={0} cy={0} rx={38} ry={46} fill={C.wood} stroke={color} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={38} ry={46} fill="none" stroke={C.german} strokeWidth={6} strokeDasharray="14 10" />
        <circle cx={0} cy={0} r={9} fill="#8D949B" stroke={color} strokeWidth={3} />
      </g>
    );
  }
  if (shield === "wicker") {
    return (
      <g>
        <rect x={-34} y={-58} width={68} height={116} rx={12} fill="#C7A66B" stroke={color} strokeWidth={5} />
        {[-36, -18, 0, 18, 36].map((yy) => (
          <line key={yy} x1={-30} y1={yy} x2={30} y2={yy} stroke="#9E7E45" strokeWidth={3} />
        ))}
      </g>
    );
  }
  return null;
};

const HeadGear: React.FC<{ head: Head; color: string }> = ({ head, color }) => {
  const r = L.headR;
  switch (head) {
    case "roman":
    case "centurion":
    case "general":
      return (
        <g>
          <path
            d={`M ${-r - 3} 2 A ${r + 3} ${r + 3} 0 0 1 ${r + 3} 2 L ${r + 3} 6 L ${-r - 3} 6 Z`}
            fill="#9AA1A8"
            stroke={color}
            strokeWidth={4}
          />
          <path d={`M ${-r - 2} 4 L ${-r - 10} 10`} stroke={color} strokeWidth={4} strokeLinecap="round" />
          {head === "roman" ? (
            <path d={`M -4 ${-r - 2} C 0 ${-r - 24} 14 ${-r - 22} 18 ${-r - 8}`} fill="none" stroke={C.roman} strokeWidth={10} strokeLinecap="round" />
          ) : (
            // transverse crest for officers
            <path
              d={`M ${-r - 6} ${-r + 4} Q 0 ${-r - 26} ${r + 6} ${-r + 4} L ${r - 2} ${-r + 8} Q 0 ${-r - 12} ${-r + 2} ${-r + 8} Z`}
              fill={head === "general" ? C.gold : C.roman}
              stroke={color}
              strokeWidth={3}
            />
          )}
        </g>
      );
    case "german":
      return (
        <g>
          <path
            d={`M ${-r + 4} ${-r + 10} C ${-r - 18} ${-r + 18} ${-r - 14} 16 ${-r - 8} 30`}
            fill="none"
            stroke="#C9963A"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <path d={`M ${-r + 2} ${-r + 4} Q 0 ${-r - 10} ${r - 2} ${-r + 4}`} fill="none" stroke="#C9963A" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case "laurel":
      return (
        <g>
          {[-50, -25, 0, 25, 50].map((a) => (
            <ellipse
              key={a}
              cx={Math.sin(rad(a)) * (r + 1)}
              cy={-Math.cos(rad(a)) * (r + 1)}
              rx={4}
              ry={9}
              transform={`rotate(${a} ${Math.sin(rad(a)) * (r + 1)} ${-Math.cos(rad(a)) * (r + 1)})`}
              fill={C.grass}
              stroke={color}
              strokeWidth={2}
            />
          ))}
        </g>
      );
    case "hood":
      return (
        <path
          d={`M ${-r - 6} 10 C ${-r - 8} ${-r - 16} ${r + 8} ${-r - 16} ${r + 6} 10`}
          fill="#7B6A55"
          stroke={color}
          strokeWidth={4}
        />
      );
    case "crown":
      return (
        <path
          d={`M ${-r + 2} ${-r + 6} L ${-r + 2} ${-r - 14} L -8 ${-r - 4} L 0 ${-r - 18} L 8 ${-r - 4} L ${r - 2} ${-r - 14} L ${r - 2} ${-r + 6} Z`}
          fill={C.gold}
          stroke={color}
          strokeWidth={3}
        />
      );
    default:
      return null;
  }
};

export const Stick: React.FC<StickProps> = ({
  x,
  y,
  scale = 1,
  face = 1,
  pose = POSES.stand,
  head = "plain",
  tunic = null,
  cloak = null,
  item = "none",
  itemRot = 0,
  itemAngle,
  shield = "none",
  pack = false,
  color = C.ink,
  opacity = 1,
  eye = "open",
  bob = 0,
  rotate = 0,
  beard = false,
  shieldDroop = 0,
}) => {
  const sw = STROKE;
  const hipX = 0;
  // legs determine hip height so feet stay on the ground
  const legDrop = (a: number, k: number) => Math.cos(rad(a)) * L.thigh + Math.cos(rad(a + k)) * L.shin;
  const hipY = -Math.max(legDrop(pose.ll, pose.lk), legDrop(pose.rl, pose.rk)) + bob;
  const lean = pose.lean ?? 0;
  const neck = pt(hipX, hipY, 180 - lean, L.torso);
  const shoulder = pt(hipX, hipY, 180 - lean, L.torso - 8);
  const headC = pt(hipX, hipY, 180 - lean, L.torso + L.headR + 4);

  const lKnee = pt(hipX, hipY, pose.ll, L.thigh);
  const lFoot = pt(lKnee[0], lKnee[1], pose.ll + pose.lk, L.shin);
  const rKnee = pt(hipX, hipY, pose.rl, L.thigh);
  const rFoot = pt(rKnee[0], rKnee[1], pose.rl + pose.rk, L.shin);
  const lElbow = pt(shoulder[0], shoulder[1], pose.la, L.upper);
  const lHand = pt(lElbow[0], lElbow[1], pose.la + pose.le, L.fore);
  const rElbow = pt(shoulder[0], shoulder[1], pose.ra, L.upper);
  const rHand = pt(rElbow[0], rElbow[1], pose.ra + pose.re, L.fore);

  const limb = (a: [number, number], b: [number, number], c: [number, number], key: string) => (
    <polyline
      key={key}
      points={`${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`}
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  const tunicPath = tunic
    ? `M ${shoulder[0] - 12} ${shoulder[1] - 2} L ${shoulder[0] + 12} ${shoulder[1] - 2} L ${hipX + 24} ${hipY + 26} L ${hipX - 24} ${hipY + 26} Z`
    : null;

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale * face} ${scale})`}
      opacity={opacity}
    >
      {cloak ? (
        <path
          d={`M ${neck[0]} ${neck[1] + 4} C ${neck[0] - 40} ${neck[1] + 40} ${hipX - 50} ${hipY + 20} ${hipX - 40} ${hipY + 40} L ${hipX - 4} ${hipY + 10} Z`}
          fill={cloak}
          stroke={color}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ) : null}
      {pack ? (
        <g transform={`translate(${shoulder[0] - 10} ${shoulder[1]}) rotate(${-25 - lean})`}>
          <line x1={0} y1={10} x2={0} y2={-80} stroke={C.wood} strokeWidth={6} strokeLinecap="round" />
          <rect x={-30} y={-82} width={34} height={30} rx={6} fill="#C9A46A" stroke={color} strokeWidth={4} />
          <circle cx={-34} cy={-50} r={14} fill="#8D949B" stroke={color} strokeWidth={4} />
          <line x1={-14} y1={-96} x2={-14} y2={-60} stroke={C.wood} strokeWidth={5} />
        </g>
      ) : null}
      {limb(shoulder, lElbow, lHand, "la")}
      {limb([hipX, hipY], lKnee, lFoot, "ll")}
      {tunicPath ? <path d={tunicPath} fill={tunic!} stroke={color} strokeWidth={4} strokeLinejoin="round" /> : null}
      <line x1={hipX} y1={hipY} x2={neck[0]} y2={neck[1]} stroke={color} strokeWidth={sw} strokeLinecap="round" />
      {limb([hipX, hipY], rKnee, rFoot, "rl")}
      <circle cx={headC[0]} cy={headC[1]} r={L.headR} fill={C.skin} stroke={color} strokeWidth={sw - 1} />
      {beard ? (
        <path
          d={`M ${headC[0] - 6} ${headC[1] + 12} Q ${headC[0] + 10} ${headC[1] + 36} ${headC[0] + 20} ${headC[1] + 8}`}
          fill="#C9963A"
          stroke={color}
          strokeWidth={3}
        />
      ) : null}
      <g transform={`translate(${headC[0]} ${headC[1]})`}>
        <HeadGear head={head} color={color} />
        {eye === "open" ? <circle cx={10} cy={-3} r={3.6} fill={color} /> : null}
        {eye === "angry" ? (
          <g>
            <circle cx={10} cy={-2} r={3.6} fill={color} />
            <line x1={3} y1={-12} x2={16} y2={-7} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        ) : null}
        {eye === "closed" ? <line x1={6} y1={-2} x2={15} y2={-2} stroke={color} strokeWidth={3} strokeLinecap="round" /> : null}
        {eye === "x" ? (
          <g stroke={color} strokeWidth={3} strokeLinecap="round">
            <line x1={6} y1={-7} x2={14} y2={1} />
            <line x1={14} y1={-7} x2={6} y2={1} />
          </g>
        ) : null}
      </g>
      {item !== "none" ? (
        <g transform={`translate(${rHand[0]} ${rHand[1]}) rotate(${itemAngle ?? -(pose.ra + pose.re) + itemRot})`}>
          <ItemShape item={item} color={color} />
        </g>
      ) : null}
      {limb(shoulder, rElbow, rHand, "ra")}
      {shield !== "none" ? (
        <g transform={`translate(${lHand[0] + 14} ${lHand[1] - 6}) rotate(${shieldDroop})`}>
          <ShieldShape shield={shield} color={color} />
        </g>
      ) : null}
    </g>
  );
};

// Preset outfits
export const LEGIONARY: Partial<StickProps> = { head: "roman", tunic: C.roman, shield: "scutum", item: "gladius" };
export const GERMAN: Partial<StickProps> = { head: "german", tunic: C.german, shield: "round", item: "spear", beard: true, itemAngle: 172 };
