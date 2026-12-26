import React from "react";
import { interpolate, staticFile } from "remotion";
import { C } from "../lib/theme";
import { useScene, prog, lerp, rand } from "../lib/timing";
import { Stage, Shot } from "../lib/Stage";
import { Stick, POSES, LEGIONARY, GERMAN, walkPose } from "../lib/Stick";
import { Pop, Txt, DrawPath, Ground, Forest, Rain, Wagon, Cross, LensRing, Bubble, Fade } from "../lib/Draw";
import { MapBase, RHINE } from "./ScenesB";

// ---------------------------------------------------------------- s09 the ambush
export const S09: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const forest = sen(1);
  const spears = sen(3);
  const kalk = sen(8);
  const swallow = sen(10);
  const iris = interpolate(f, [0, 40], [0, 1300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const droop = prog(f, at("shield"), 30) * 35;
  const scatter = prog(f, at("form"), 15);

  return (
    <Stage dur={end} bg={C.storm}>
      <Shot f={f} from={0} to={forest}>
        <rect x={0} y={0} width={1920} height={1080} fill="#E7EBD9" />
        <circle cx={960} cy={540} r={iris} fill={C.paper} />
        <LensRing cx={960} cy={540} r={Math.max(1, iris)} color={C.roman} width={22} />
        <Pop f={f} at={6} x={960} y={540}>
          <Txt x={0} y={0} size={120} font="marker" color={C.roman}>
            LENS 1
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={forest} to={kalk}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.storm} />
        <Forest y={720} count={14} seed={21} fill="#25332A" stroke="#121812" scale={1.1} />
        <Ground y={820} fill={C.mud} color="#2A2017" />
        <Wagon x={1550} y={850} s={1.2} tilt={prog(f, at("wagons"), 30) * 12} />
        {[300, 520, 740, 1180].map((x, i) => (
          <Stick
            key={x}
            x={x}
            y={830}
            scale={1.25}
            face={scatter > 0.5 && i % 2 === 1 ? -1 : 1}
            {...LEGIONARY}
            pose={scatter > 0 ? POSES.shieldUp : walkPose(f * 0.18 + i, 0.6, POSES.burdened)}
            rotate={scatter * (i % 2 ? 6 : -4)}
          />
        ))}
        <Stick x={960} y={850} scale={1.7} {...LEGIONARY} pose={POSES.shieldUp} shieldDroop={droop} />
        {/* spears from the trees */}
        {Array.from({ length: 10 }).map((_, i) => {
          const t0 = spears + i * 9 + Math.floor(rand(i) * 6);
          const p = prog(f, t0, 14, (t) => t);
          if (p <= 0) return null;
          const fromLeft = i % 2 === 0;
          const sx = fromLeft ? -50 : 1970;
          const sy = 380 + rand(i * 3) * 200;
          const tx = 250 + rand(i * 5) * 1400;
          const ty = 790;
          const x = lerp(sx, tx, p);
          const y = lerp(sy, ty, p) - Math.sin(p * Math.PI) * 120;
          const ang = (Math.atan2(ty - sy, tx - sx) * 180) / Math.PI;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${ang})`}>
              <line x1={-120} y1={0} x2={0} y2={0} stroke={C.wood} strokeWidth={6} strokeLinecap="round" />
              <path d="M 0 -8 L 26 0 L 0 8 Z" fill="#8D949B" stroke={C.ink} strokeWidth={2} />
            </g>
          );
        })}
        {/* warriors appear and vanish in the tree line */}
        {Array.from({ length: 6 }).map((_, i) => {
          const t0 = at("warriors") + i * 14;
          const o = interpolate(f, [t0, t0 + 6, t0 + 30, t0 + 38], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return o > 0 ? (
            <g key={i} opacity={o}>
              <Stick x={120 + rand(i * 7) * 1680} y={720} scale={1} face={i % 2 ? -1 : 1} {...GERMAN} pose={POSES.hold} color="#0D0F0C" eye="angry" />
            </g>
          ) : null;
        })}
        <Rain f={f} n={190} />
        <Pop f={f} at={forest} x={960} y={140}>
          <Txt x={0} y={0} size={58} color="#F3EBDD">
            raining for days
          </Txt>
        </Pop>
        <Pop f={f} at={at("form")} x={420} y={260}>
          <Txt x={0} y={0} size={54} color="#F3EBDD">
            no battle line
          </Txt>
        </Pop>
        <Pop f={f} at={at("shield")} x={1450} y={260}>
          <Txt x={0} y={0} size={54} color="#F3EBDD">
            soaked shield = dead weight
          </Txt>
        </Pop>
        <Pop f={f} at={at("break")} x={1500} y={380}>
          <Txt x={0} y={0} size={54} color={C.gold}>
            open country →
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={kalk} to={swallow}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />
        {/* hill */}
        <path d="M -20 820 L -20 300 C 300 300 520 420 720 640 L 760 820 Z" fill="#9DB08A" stroke={C.ink} strokeWidth={7} />
        <Forest y={420} count={3} x0={20} x1={420} seed={4} scale={0.8} />
        {/* turf wall on the slope */}
        <Pop f={f} at={at("wall")} x={640} y={600}>
          <rect x={-40} y={-120} width={80} height={140} fill="#8A6A3F" stroke={C.ink} strokeWidth={6} />
          {[-90, -60, -30, 0].map((yy) => (
            <line key={yy} x1={-40} y1={yy} x2={40} y2={yy} stroke="#6B4F2C" strokeWidth={4} />
          ))}
        </Pop>
        {/* bog */}
        <path d="M 1180 820 C 1300 780 1700 790 1940 800 L 1940 1080 L 1180 1080 Z" fill="#6E8F7E" stroke={C.ink} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={1250 + i * 55} y1={810} x2={1240 + i * 55} y2={740 - (i % 3) * 20} stroke="#4F6B39" strokeWidth={5} strokeLinecap="round" />
        ))}
        <Ground y={820} />
        {/* the path squeezed between */}
        {Array.from({ length: 6 }).map((_, i) => (
          <Stick key={i} x={800 + i * 70} y={820} scale={0.7} {...LEGIONARY} item="none" pose={walkPose(f * 0.25 + i, 0.8)} />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <Pop key={i} f={f} at={at("waiting") + i * 4} x={420 + i * 50} y={520 + i * 12}>
            <Stick x={0} y={0} scale={0.75} {...GERMAN} pose={POSES.hold} eye="angry" />
          </Pop>
        ))}
        <Pop f={f} at={kalk} x={960} y={140}>
          <Txt x={0} y={0} size={90} font="marker">
            KALKRIESE
          </Txt>
        </Pop>
        <Pop f={f} at={at("hill")} x={300} y={240}>
          <Txt x={0} y={0} size={50}>
            hill
          </Txt>
        </Pop>
        <Pop f={f} at={at("bog")} x={1560} y={940}>
          <Txt x={0} y={0} size={50} color="#FFFFFF">
            bog
          </Txt>
        </Pop>
        <Pop f={f} at={at("wall")} x={760} y={380}>
          <Txt x={0} y={0} size={50} color={C.german}>
            a hidden wall
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={swallow} to={end + 20}>
        <rect x={0} y={0} width={1920} height={1080} fill="#1B211C" />
        {(() => {
          const close = prog(f, swallow, 120, (t) => t);
          return (
            <g>
              <g transform={`translate(${-200 + close * 380} 0)`}>
                <Forest y={900} count={5} x0={-100} x1={600} seed={31} fill="#15201A" stroke="#070A08" scale={1.8} />
              </g>
              <g transform={`translate(${200 - close * 380} 0)`}>
                <Forest y={900} count={5} x0={1320} x1={2020} seed={41} fill="#15201A" stroke="#070A08" scale={1.8} />
              </g>
            </g>
          );
        })()}
        {Array.from({ length: 48 }).map((_, i) => {
          const col = i % 12;
          const row = Math.floor(i / 12);
          const gone = prog(f, at("cease") + rand(i) * 30, 15);
          return (
            <Stick
              key={i}
              x={520 + col * 80}
              y={560 + row * 95}
              scale={0.42}
              head="roman"
              tunic={C.roman}
              color="#D8D2C2"
              pose={POSES.stand}
              opacity={lerp(1, 0.08, gone)}
            />
          );
        })}
        <Fade o={prog(f, at("varus"), 10) * (1 - prog(f, sen(12), 15))}>
          <Stick
            x={960}
            y={440}
            scale={1.2}
            head="general"
            tunic={C.roman}
            cloak={C.romanDark}
            pose={POSES.kneel}
            color="#D8D2C2"
            eye="closed"
            opacity={1 - prog(f, at("life"), 30) * 0.8}
          />
          <Txt x={960} y={100} size={60} color="#D8D2C2">
            Varus
          </Txt>
        </Fade>
        <Pop f={f} at={at("fifteen")} x={960} y={180}>
          <Txt x={0} y={0} size={100} font="marker" color="#E9DCC6">
            15,000–20,000
          </Txt>
          <Txt x={0} y={90} size={52} color="#B9B3A6">
            men lost
          </Txt>
        </Pop>
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s10 aftermath
export const S10: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const map = sen(2);
  const rome = sen(5);
  const thud = rome + 30;
  const bang = f > thud && f < at("numbers") ? Math.max(0, Math.sin((f - thud) * 0.32)) : 0;

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={map}>
        <rect x={0} y={0} width={1920} height={1080} fill="#E7EBD9" />
        <Ground y={820} fill="#C9D3A8" />
        <Stick x={760} y={820} scale={1.9} {...GERMAN} shield="none" pose={POSES.cheer} itemAngle={190} />
        {[0, 1].map((i) => (
          <Pop key={i} f={f} at={at("eagle") + i * 6} x={1180 + i * 260} y={820}>
            <Stick x={0} y={0} scale={1.4} face={-1} {...GERMAN} shield="none" item="eagle" itemAngle={0} pose={POSES.hold} />
          </Pop>
        ))}
        <Pop f={f} at={at("victory")} x={760} y={220}>
          <Txt x={0} y={0} size={70} font="marker" color={C.german}>
            VICTORY
          </Txt>
        </Pop>
        <Pop f={f} at={at("trophies")} x={1310} y={250}>
          <Txt x={0} y={0} size={52}>
            Rome's sacred eagles, taken
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={map} to={rome}>
        <MapBase f={f} />
        {[0, 1, 2].map((i) => (
          <DrawPath
            key={i}
            d={`M ${560 + i * 40} ${360 + i * 200} C ${900} ${300 + i * 200} ${1100} ${380 + i * 200} ${1350 - i * 60} ${420 + i * 180}`}
            p={prog(f, at("revenge") + i * 6, 30)}
            stroke={C.roman}
            width={12}
            dash={undefined}
          />
        ))}
        <Pop f={f} at={at("revenge")} x={1250} y={980}>
          <Txt x={0} y={0} size={48} color={C.roman}>
            revenge campaigns
          </Txt>
        </Pop>
        <Pop f={f} at={at("recovers")} x={1500} y={600}>
          <Txt x={0} y={0} size={48}>
            the lost eagles come home
          </Txt>
        </Pop>
        <Pop f={f} at={sen(3)} x={1420} y={300}>
          <Txt x={0} y={0} size={60} font="marker">
            PROVINCE?
          </Txt>
          <Cross x={0} y={0} s={2.2} p={prog(f, sen(3) + 8, 14)} />
        </Pop>
        <DrawPath d={RHINE} p={prog(f, sen(4), 40)} stroke={C.roman} width={30} />
        <Pop f={f} at={at("edge")} x={430} y={860}>
          <Txt x={0} y={0} size={54} color={C.roman}>
            the empire's edge
          </Txt>
          <Txt x={0} y={60} size={44} color={C.grey}>
            for centuries
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={rome} to={end + 20}>
        <Ground y={820} />
        {/* door */}
        <rect x={880} y={380} width={190} height={440} fill={C.wood} stroke={C.ink} strokeWidth={7} />
        <circle cx={1040} cy={610} r={10} fill={C.gold} stroke={C.ink} strokeWidth={4} />
        <Stick
          x={700}
          y={820}
          scale={1.8}
          head="laurel"
          tunic={C.purple}
          cloak="#4A2B55"
          pose={{ ...POSES.shrug, lean: bang * 26 }}
        />
        {bang > 0.92 ? (
          <Txt x={860} y={330} size={80} font="marker" color={C.roman} rotate={-10}>
            THUD
          </Txt>
        ) : null}
        <Pop f={f} at={rome} x={700} y={300}>
          <Txt x={0} y={0} size={54} font="marker" color={C.purple}>
            AUGUSTUS
          </Txt>
        </Pop>
        <Pop f={f} at={at("quintilius")} x={1460} y={300}>
          <Bubble x={0} y={0} w={760} h={220} tail="left" />
          <Txt x={0} y={-40} size={52}>
            "Quintilius Varus,
          </Txt>
          <Txt x={0} y={30} size={52}>
            give me back my legions!"
          </Txt>
        </Pop>
        {["XVII", "XVIII", "XIX"].map((n, i) => (
          <Pop key={n} f={f} at={at("numbers") + i * 6} x={1240 + i * 220} y={700}>
            <rect x={-90} y={-55} width={180} height={110} fill={C.roman} stroke={C.ink} strokeWidth={6} />
            <Txt x={0} y={4} size={60} color="#FFF" font="marker">
              {n}
            </Txt>
            <Cross x={0} y={0} s={1.6} color={C.ink} p={prog(f, at("never") + i * 5, 12)} />
          </Pop>
        ))}
        <Pop f={f} at={at("never")} x={1460} y={860}>
          <Txt x={0} y={0} size={46}>
            never used again
          </Txt>
        </Pop>
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s11 outro + end card
export const S11: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const next = sen(5);
  const sub = sen(6);
  const hero = sen(4);
  const click = sub + 30;

  return (
    <Stage dur={end + 150}>
      <Shot f={f} from={0} to={next}>
        <defs>
          <clipPath id="outL">
            <circle cx={600} cy={540} r={300} />
          </clipPath>
          <clipPath id="outR">
            <circle cx={1320} cy={540} r={300} />
          </clipPath>
        </defs>
        <g clipPath="url(#outL)">
          <rect x={0} y={0} width={1920} height={1080} fill="#E9DCC6" />
          <Forest y={700} count={4} x0={300} x1={900} seed={61} />
          <Ground y={760} />
          <Stick x={600} y={760} scale={1.5} {...LEGIONARY} pose={POSES.stand} />
        </g>
        <g clipPath="url(#outR)">
          <rect x={0} y={0} width={1920} height={1080} fill="#DCE5C9" />
          <Forest y={700} count={4} x0={1020} x1={1620} seed={61} />
          <Ground y={760} />
          <Stick x={1320} y={760} scale={1.5} face={-1} {...GERMAN} pose={POSES.hold} />
        </g>
        <LensRing cx={600} cy={540} r={300} />
        <LensRing cx={1320} cy={540} r={300} />
        <path d="M 900 530 Q 960 470 1020 530" fill="none" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <Pop f={f} at={sen(1)} x={960} y={130}>
          <Txt x={0} y={0} size={64}>
            two men, the same forest
          </Txt>
        </Pop>
        <Pop f={f} at={at("professional")} x={600} y={920}>
          <Txt x={0} y={0} size={46} color={C.roman}>
            soldier of a superpower
          </Txt>
        </Pop>
        <Pop f={f} at={at("farmer")} x={1320} y={920}>
          <Txt x={0} y={0} size={46} color={C.german}>
            farmer defending his land
          </Txt>
        </Pop>
        <Pop f={f} at={hero} x={960} y={540}>
          <circle r={95} fill={C.gold} stroke={C.ink} strokeWidth={7} />
          <Txt x={0} y={6} size={70} font="marker">
            HERO?
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={next} to={end + 170}>
        <Txt x={960} y={110} size={54} color={C.grey}>
          next time on Two Lenses
        </Txt>
        <Pop f={f} at={at("medieval")} x={960} y={210}>
          <Txt x={0} y={0} size={96} font="marker" color={C.roman}>
            LIFE AS A MEDIEVAL PEASANT
          </Txt>
        </Pop>
        <Ground y={760} />
        <Pop f={f} at={at("peasant")} x={560} y={760}>
          <Stick x={0} y={0} scale={1.5} head="hood" tunic="#9C8A6A" item="hoe" itemAngle={176} pose={POSES.hold} />
        </Pop>
        <Pop f={f} at={at("lord")} x={1330} y={760}>
          {/* castle */}
          <g transform="translate(220 0)">
            <rect x={-120} y={-260} width={240} height={260} fill="#C9C1B1" stroke={C.ink} strokeWidth={6} />
            {[-120, -60, 0, 60].map((x) => (
              <rect key={x} x={x} y={-290} width={40} height={32} fill="#C9C1B1" stroke={C.ink} strokeWidth={5} />
            ))}
            <path d="M -30 0 L -30 -80 Q 0 -110 30 -80 L 30 0 Z" fill={C.wood} stroke={C.ink} strokeWidth={5} />
          </g>
          <Stick x={0} y={0} scale={1.6} face={-1} head="crown" tunic={C.purple} cloak={C.roman} pose={POSES.point} />
        </Pop>
        {/* subscribe */}
        <Pop f={f} at={sub} x={960} y={900}>
          <g transform={`scale(${f > click && f < click + 6 ? 0.92 : 1})`}>
            <rect x={-230} y={-55} width={460} height={110} rx={20} fill={f > click ? "#8C8C8C" : "#CC0000"} />
            <Txt x={0} y={4} size={60} color="#FFF" font="marker">
              {f > click ? "SUBSCRIBED" : "SUBSCRIBE"}
            </Txt>
          </g>
          <g transform={`translate(${interpolate(f, [sub + 6, click], [260, 80], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} ${interpolate(
            f,
            [sub + 6, click],
            [120, 20],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )})`}>
            <path d="M 0 0 L 0 56 L 14 42 L 26 66 L 36 61 L 24 38 L 44 38 Z" fill="#FFFFFF" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </Pop>
      </Shot>

      {/* End-screen hold: space for YouTube end-screen elements */}
      <Fade o={prog(f, end + 10, 15)}>
        <rect x={0} y={0} width={1920} height={1080} fill="#141B33" />
        <image href={staticFile("brand.png")} x={60} y={0} width={1800} height={1080} />
      </Fade>
    </Stage>
  );
};

