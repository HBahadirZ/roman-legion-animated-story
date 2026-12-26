import { AbsoluteFill } from "remotion";
import { C } from "./lib/theme";
import { Stick, POSES, LEGIONARY, GERMAN } from "./lib/Stick";
import { Txt, Forest, Ground, LensRing, Rain } from "./lib/Draw";

export const Thumbnail = () => (
  <AbsoluteFill style={{ backgroundColor: "#141B33" }}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <defs>
        <clipPath id="tL">
          <circle cx={560} cy={640} r={360} />
        </clipPath>
        <clipPath id="tR">
          <circle cx={1360} cy={640} r={360} />
        </clipPath>
      </defs>
      <g clipPath="url(#tL)">
        <rect x={0} y={0} width={1920} height={1080} fill="#E9C9A0" />
        <Ground y={930} fill={C.mud} />
        <Stick x={560} y={960} scale={2.6} {...LEGIONARY} pose={POSES.shieldUp} />
      </g>
      <g clipPath="url(#tR)">
        <rect x={0} y={0} width={1920} height={1080} fill="#1A2A22" />
        <Forest y={900} count={5} x0={1000} x1={1720} seed={9} fill="#0F1A13" stroke="#05080A" scale={1.6} />
        <Rain f={10} n={60} opacity={0.4} />
        <Stick x={1360} y={980} scale={2.6} face={-1} {...GERMAN} pose={POSES.hold} color="#050605" tunic="#22351C" />
        <circle cx={1333} cy={610} r={9} fill="#F6E36A" />
      </g>
      <LensRing cx={560} cy={640} r={360} color="#F0E2BE" width={30} />
      <LensRing cx={1360} cy={640} r={360} color="#F0E2BE" width={30} />
      <path d="M 920 620 Q 960 560 1000 620" fill="none" stroke="#F0E2BE" strokeWidth={30} strokeLinecap="round" />
      <Txt x={960} y={150} size={150} font="marker" color="#F6D35B" outline="#141B33">
        ROMAN SOLDIER
      </Txt>
      <Txt x={1580} y={330} size={100} font="marker" color="#FFFFFF" outline="#141B33" rotate={8}>
        9 AD
      </Txt>
    </svg>
  </AbsoluteFill>
);
