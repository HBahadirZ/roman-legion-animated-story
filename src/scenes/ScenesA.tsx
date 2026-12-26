import React from "react";
import { interpolate } from "remotion";
import { C } from "../lib/theme";
import { useScene, prog, popIn, lerp } from "../lib/timing";
import { Stage, Shot } from "../lib/Stage";
import { Stick, POSES, LEGIONARY, GERMAN, walkPose, mixPose } from "../lib/Stick";
import {
  Pop,
  Txt,
  Stamp,
  DrawPath,
  Ground,
  Forest,
  Tree,
  Rain,
  Check,
  Cross,
  House,
  Mule,
  Tent,
  Heart,
  LensRing,
  Fade,
} from "../lib/Draw";

const YOU_TUNIC = "#D8C3A5";

// ---------------------------------------------------------------- s01 hook
export const S01: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const rewind = sen(4);
  const title = sen(5);
  const deadAt = at("dead");
  const ghost = prog(f, deadAt, 20);

  return (
    <Stage dur={end} bg={C.storm}>
      {/* Storm in Germania */}
      <Shot f={f} from={0} to={rewind}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.storm} />
        <Forest y={760} count={12} seed={3} fill="#2C3A33" stroke="#1A211E" scale={1.3} />
        <Ground y={820} fill={C.mud} color="#2A2017" />
        {[330, 600, 1320, 1590].map((x, i) => (
          <Stick
            key={x}
            x={x}
            y={830}
            scale={1.55}
            face={i < 2 ? 1 : -1}
            {...LEGIONARY}
            pose={POSES.shieldUp}
            opacity={lerp(0.9, 0.25, ghost)}
            color={ghost > 0.5 ? "#4A4F57" : C.ink}
            eye={ghost > 0.5 ? "x" : "open"}
          />
        ))}
        <Stick
          x={960}
          y={870}
          scale={2.2}
          {...LEGIONARY}
          pose={POSES.shieldUp}
          bob={Math.sin(f * 1.7) * 1.5}
        />
        <Rain f={f} n={170} />
        <Pop f={f} at={at("year")} x={260} y={150}>
          <Txt x={0} y={0} size={120} font="marker" color="#F3EBDD">
            9 AD
          </Txt>
          <Txt x={0} y={80} size={44} color="#C9D2DC">
            Germania
          </Txt>
        </Pop>
        <Pop f={f} at={at("twenty")} x={1290} y={420}>
          <Txt x={0} y={0} size={56} color="#F3EBDD">
            you, age 24
          </Txt>
          <DrawPath d="M -60 30 Q -150 80 -190 150" p={prog(f, at("twenty") + 6, 12)} stroke="#F3EBDD" width={6} />
        </Pop>
        <Pop f={f} at={at("mud")} x={960} y={930}>
          <Txt x={0} y={0} size={46} color="#E8D2B0">
            ankle-deep mud
          </Txt>
        </Pop>
      </Shot>

      {/* Rewind: six years back */}
      <Shot f={f} from={rewind} to={title}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />
        <g transform="translate(960 470)">
          <circle r={230} fill="#FFFFFF" stroke={C.ink} strokeWidth={12} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={Math.sin((i * Math.PI) / 6) * 190}
              y1={-Math.cos((i * Math.PI) / 6) * 190}
              x2={Math.sin((i * Math.PI) / 6) * 210}
              y2={-Math.cos((i * Math.PI) / 6) * 210}
              stroke={C.ink}
              strokeWidth={8}
              strokeLinecap="round"
            />
          ))}
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={-160}
            stroke={C.roman}
            strokeWidth={12}
            strokeLinecap="round"
            transform={`rotate(${-(f - rewind) * 14})`}
          />
          <line x1={0} y1={0} x2={0} y2={-110} stroke={C.ink} strokeWidth={14} strokeLinecap="round" transform={`rotate(${-(f - rewind) * 1.6})`} />
          <circle r={16} fill={C.ink} />
        </g>
        <Txt x={960} y={830} size={110} font="marker" color={C.roman}>
          {`${Math.max(3, 9 - Math.floor(prog(f, at("six"), 45, (t) => t) * 6))} AD`}
        </Txt>
        <Pop f={f} at={at("signed")} x={960} y={950}>
          <Txt x={0} y={0} size={52}>
            the day you signed your life away to Rome
          </Txt>
        </Pop>
      </Shot>

      {/* Title + two lenses */}
      <Shot f={f} from={title} to={end + 20}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />
        <TitleLenses f={f} start={title} left={at("yours")} right={at("man", 1)} />
      </Shot>
    </Stage>
  );
};

const TitleLenses: React.FC<{ f: number; start: number; left: number; right: number }> = ({ f, start, left, right }) => {
  const p = popIn(f, start, 18);
  const lFocus = prog(f, left, 12);
  const rFocus = prog(f, right, 12);
  return (
    <g>
      <g transform={`translate(960 140) scale(${p})`}>
        <Txt x={0} y={-30} size={58}>
          LIFE AS A
        </Txt>
        <Txt x={0} y={50} size={120} font="marker" color={C.roman}>
          ROMAN LEGIONARY
        </Txt>
      </g>
      <defs>
        <clipPath id="lensL">
          <circle cx={600} cy={610} r={265} />
        </clipPath>
        <clipPath id="lensR">
          <circle cx={1320} cy={610} r={265} />
        </clipPath>
      </defs>
      <g opacity={prog(f, start + 6, 14)}>
        <g clipPath="url(#lensL)">
          <rect x={300} y={300} width={600} height={600} fill="#E9DCC6" />
          <Fade o={lFocus}>
            <Ground y={790} />
            <Stick x={600} y={790} scale={1.6} {...LEGIONARY} pose={POSES.stand} />
          </Fade>
        </g>
        <g clipPath="url(#lensR)">
          <rect x={1020} y={300} width={600} height={600} fill={C.night} />
          <Forest y={800} count={5} x0={1040} x1={1600} seed={9} fill="#26362B" stroke="#121812" scale={1.2} />
          <Fade o={rFocus}>
            <Stick x={1320} y={810} scale={1.6} face={-1} {...GERMAN} pose={POSES.hold} color="#0D0F0C" />
            <circle cx={1306} cy={548} r={5} fill="#F2E7A0" />
          </Fade>
        </g>
        <LensRing cx={600} cy={610} r={265} />
        <LensRing cx={1320} cy={610} r={265} />
        <path d="M 865 600 Q 960 540 1055 600" fill="none" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <Pop f={f} at={left} x={600} y={930}>
          <Txt x={0} y={0} size={54} color={C.roman}>
            Lens 1: you
          </Txt>
        </Pop>
        <Pop f={f} at={right} x={1320} y={930}>
          <Txt x={0} y={0} size={54} color={C.german}>
            Lens 2: the man in the forest
          </Txt>
        </Pop>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- s02 enlisting
export const S02: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const station = sen(3);
  const oath = sen(4);
  const years = sen(5);
  const doom = sen(6);
  const youX = interpolate(f, [sen(1), sen(1) + 20, sen(2) + 10, sen(2) + 60], [760, 560, 560, -250], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walking = f > sen(2) + 10 && f < sen(2) + 60;
  const legionsGlow = prog(f, sen(2), 10);

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={station}>
        <Txt x={960} y={90} size={52} color={C.grey}>
          Northern Italy · 3 AD
        </Txt>
        <Ground y={820} />
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={1000 + i * 40} y1={820} x2={1006 + i * 40} y2={760 - (i % 3) * 8} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        ))}
        <House x={1460} y={820} s={1.2} />
        <Stick
          x={youX}
          y={820}
          scale={1.6}
          tunic={YOU_TUNIC}
          face={walking ? -1 : 1}
          pose={walking ? walkPose(f * 0.3) : POSES.stand}
        />
        <Pop f={f} at={at("eighteen")} x={youX} y={420}>
          <Txt x={0} y={0} size={50} color={C.roman}>
            you, 18
          </Txt>
        </Pop>
        <Pop f={f} at={at("brother")} x={1180} y={820}>
          <Stick x={0} y={0} scale={1.75} face={-1} tunic="#9DB08A" item="hoe" itemAngle={176} pose={POSES.hold} />
          <Txt x={0} y={-430} size={46}>
            big brother gets the farm
          </Txt>
        </Pop>
        <Fade o={1 - prog(f, sen(2) + 10, 15)}>
          <Pop f={f} at={at("two")} x={860} y={820}>
            <line x1={0} y1={0} x2={0} y2={-360} stroke={C.wood} strokeWidth={14} strokeLinecap="round" />
            <Pop f={f} at={at("stay")} x={110} y={-300}>
              <path d="M -110 -36 L 150 -36 L 190 0 L 150 36 L -110 36 Z" fill="#E8D6B0" stroke={C.ink} strokeWidth={5} />
              <Txt x={30} y={2} size={40}>
                stay poor
              </Txt>
            </Pop>
          </Pop>
        </Fade>
        <Pop f={f} at={at("join")} x={860 - 130} y={820 - 200}>
          <g transform={`scale(${1 + legionsGlow * 0.18})`}>
            <path d="M -240 0 L -200 -40 L 110 -40 L 110 40 L -200 40 Z" fill={legionsGlow > 0 ? C.roman : "#E8D6B0"} stroke={C.ink} strokeWidth={5} />
            <Txt x={-50} y={2} size={40} color={legionsGlow > 0 ? "#FFF" : C.ink}>
              join the legions
            </Txt>
          </g>
        </Pop>
      </Shot>

      <Shot f={f} from={station} to={years}>
        <Ground y={820} />
        {/* recruiting table */}
        <rect x={1180} y={650} width={360} height={30} fill={C.wood} stroke={C.ink} strokeWidth={5} />
        <line x1={1210} y1={680} x2={1210} y2={820} stroke={C.ink} strokeWidth={7} />
        <line x1={1510} y1={680} x2={1510} y2={820} stroke={C.ink} strokeWidth={7} />
        <Stick x={1440} y={820} scale={1.5} face={-1} head="centurion" tunic={C.roman} pose={POSES.sit} item="scroll" itemAngle={-60} />
        <Stick
          x={980}
          y={820}
          scale={1.6}
          tunic={YOU_TUNIC}
          pose={mixPose(POSES.stand, POSES.oath, prog(f, oath, 10))}
        />
        {/* height ruler */}
        <Pop f={f} at={at("tall")} x={850} y={820}>
          <rect x={-14} y={-420} width={28} height={420} fill="#F8F1E2" stroke={C.ink} strokeWidth={4} />
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1={-14} y1={-i * 42} x2={4} y2={-i * 42} stroke={C.ink} strokeWidth={3} />
          ))}
        </Pop>
        <Fade o={1 - prog(f, oath, 12)}>
          <g transform="translate(140 230)">
            <Pop f={f} at={station} x={0} y={0}>
              <rect x={0} y={-60} width={560} height={440} rx={18} fill="#FFFFFF" stroke={C.ink} strokeWidth={6} />
              <Txt x={280} y={-10} size={50} font="marker">
                RECRUIT CHECK
              </Txt>
            </Pop>
            {[
              ["citizen", "Roman citizen"],
              ["tall", "tall enough"],
              ["eyes", "eyes work"],
              ["fingers", "all fingers"],
            ].map(([w, label], i) => (
              <Pop key={w} f={f} at={at(w)} x={40} y={80 + i * 80}>
                <Check x={20} y={0} />
                <Txt x={70} y={4} size={48} anchor="start">
                  {label}
                </Txt>
              </Pop>
            ))}
          </g>
        </Fade>
        <Stamp f={f} at={at("sacramentum")} x={520} y={260} text="SACRAMENTUM" size={86} />
        <Pop f={f} at={at("obey")} x={520} y={420}>
          <Txt x={0} y={0} size={54}>
            obey your commander
          </Txt>
        </Pop>
        <Pop f={f} at={at("desert")} x={520} y={500}>
          <Txt x={0} y={0} size={54}>
            never desert
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={years} to={end + 20}>
        <Txt x={960} y={150} size={66} font="marker">
          YOUR CONTRACT
        </Txt>
        {Array.from({ length: 25 }).map((_, i) => {
          const isVet = i >= 20;
          const p = isVet ? prog(f, at("five") + (i - 20) * 3, 6) : prog(f, at("twenty") + i * 2, 6);
          return (
            <rect
              key={i}
              x={260 + i * 56}
              y={260}
              width={48}
              height={90}
              rx={6}
              fill={p > 0.5 ? (isVet ? C.gold : C.roman) : "#FFFFFF"}
              stroke={C.ink}
              strokeWidth={4}
            />
          );
        })}
        <Pop f={f} at={at("twenty") + 40} x={800} y={410}>
          <Txt x={0} y={0} size={52} color={C.roman}>
            20 years of service
          </Txt>
        </Pop>
        <Pop f={f} at={at("five") + 10} x={1520} y={410}>
          <Txt x={0} y={0} size={46} color="#A97A17">
            + 5 as a veteran
          </Txt>
        </Pop>
        <Ground y={880} />
        {Array.from({ length: 10 }).map((_, i) => {
          const dies = [1, 3, 4, 7, 8].includes(i);
          const g = dies ? prog(f, doom + 20 + i * 4, 18) : 0;
          return (
            <Stick
              key={i}
              x={330 + i * 140}
              y={880}
              scale={1.05}
              tunic={C.roman}
              head="roman"
              pose={POSES.oath}
              opacity={lerp(1, 0.18, g)}
              eye={g > 0.5 ? "x" : "open"}
            />
          );
        })}
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s03 training & kit
export const S03: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const drill = at("practise");
  const real = sen(3);
  const load = sen(9);
  const mules = sen(11);
  const strike = (Math.sin((f - drill) * 0.35) + 1) / 2;
  const scroll = (f * 9) % 1920;
  const burden = prog(f, load, 60);

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={drill}>
        <Ground y={820} />
        <g transform={`translate(${-scroll} 0)`}>
          <Forest y={820} count={6} x0={0} x1={1920} seed={2} />
          <Forest y={820} count={6} x0={1920} x1={3840} seed={2} />
        </g>
        <Stick x={900} y={820} scale={1.7} {...LEGIONARY} shield="none" item="none" pack pose={walkPose(f * 0.32, 1, POSES.burdened)} />
        <Stamp f={f} at={at("training")} x={960} y={220} text="TRAINING" size={100} />
        <Pop f={f} at={at("three")} x={1400} y={430}>
          <Txt x={0} y={0} size={56}>
            full kit, 3× a month
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={drill} to={real}>
        <Ground y={820} />
        {/* training post */}
        <rect x={1140} y={500} width={50} height={320} fill={C.wood} stroke={C.ink} strokeWidth={6} />
        <Stick
          x={930}
          y={820}
          scale={1.7}
          head="roman"
          tunic={YOU_TUNIC}
          shield="wicker"
          item="woodSword"
          pose={mixPose(POSES.hold, { ...POSES.hold, ra: 120, re: -20, lean: 12 }, strike)}
        />
        <Pop f={f} at={at("wicker")} x={560} y={360}>
          <Txt x={0} y={0} size={52}>
            wicker shield
          </Txt>
        </Pop>
        <Pop f={f} at={at("wooden", 1)} x={1450} y={360}>
          <Txt x={0} y={0} size={52}>
            wooden sword
          </Txt>
        </Pop>
        <Stamp f={f} at={at("twice")} x={960} y={190} text="2× HEAVIER" size={84} />
      </Shot>

      <Shot f={f} from={real} to={end + 20}>
        <Ground y={840} />
        <Stick
          x={960}
          y={840}
          scale={2}
          tunic={C.roman}
          head={f >= at("helmet") ? "roman" : "plain"}
          item={f >= at("gladius") && f < load ? "gladius" : "none"}
          shield={f >= at("scutum") && f < load ? "scutum" : "none"}
          pack={f >= load}
          pose={mixPose(f >= at("gladius") ? POSES.hold : POSES.stand, POSES.burdened, burden)}
          bob={burden * 6}
        />
        {/* pila leaning */}
        <Pop f={f} at={at("pila")} x={1180} y={840}>
          <line x1={0} y1={0} x2={30} y2={-380} stroke={C.wood} strokeWidth={8} />
          <line x1={30} y1={-380} x2={38} y2={-470} stroke="#8D949B" strokeWidth={5} />
          <line x1={30} y1={0} x2={60} y2={-380} stroke={C.wood} strokeWidth={8} />
          <line x1={60} y1={-380} x2={68} y2={-470} stroke="#8D949B" strokeWidth={5} />
        </Pop>
        <Fade o={1 - prog(f, load, 12)}>
          {[
            ["gladius", "gladius: stab, don't swing", 460, 330],
            ["pila", "2 pila: bend on impact", 1480, 300],
            ["scutum", "scutum", 520, 620],
            ["helmet", "iron helmet", 1450, 560],
            ["hobnailed", "hobnailed sandals", 1450, 760],
          ].map(([w, label, x, y]) => (
            <Pop key={w as string} f={f} at={at(w as string)} x={x as number} y={y as number}>
              <rect x={-230} y={-42} width={460} height={84} rx={16} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
              <Txt x={0} y={2} size={46}>
                {label}
              </Txt>
            </Pop>
          ))}
        </Fade>
        {[
          ["food", "food"],
          ["pot", "cooking pot"],
          ["saw", "saw"],
          ["pickaxe", "pickaxe"],
          ["stakes", "stakes"],
          ["basket", "basket"],
        ].map(([w, label], i) => (
          <Pop key={w} f={f} at={at(w)} x={i % 2 === 0 ? 420 : 1500} y={260 + Math.floor(i / 2) * 120}>
            <rect x={-170} y={-40} width={340} height={80} rx={40} fill="#C9A46A" stroke={C.ink} strokeWidth={5} />
            <Txt x={0} y={2} size={46}>
              + {label}
            </Txt>
          </Pop>
        ))}
        <Pop f={f} at={at("around")} x={960} y={150}>
          <Txt x={0} y={0} size={110} font="marker" color={C.roman}>
            ≈ 30 KG
          </Txt>
        </Pop>
        <Fade o={prog(f, mules, 10)}>
          <Mule x={interpolate(f, [mules, mules + 40], [2100, 1420], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} y={840} s={1.6} face={-1} />
        </Fade>
        <Stamp f={f} at={at("marius")} x={960} y={960} text="MARIUS'S MULES" size={74} />
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s04 march & camp
export const S04: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const stopAt = at("stop");
  const camp = sen(3);
  const tentScene = sen(5);
  const amp = 1 - prog(f, stopAt, 15);
  const scroll = (f * 7 * amp + (f > stopAt ? 0 : 0)) % 1920;
  const night = prog(f, at("dark"), 15);

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={camp}>
        <Ground y={820} />
        <g transform={`translate(${-scroll} 0)`}>
          {[0, 1920].map((ox) => (
            <g key={ox} transform={`translate(${ox} 0)`}>
              <Tree x={200} y={820} s={0.9} />
              <Tree x={1100} y={820} s={1.1} />
              <rect x={1600} y={760} width={40} height={60} rx={10} fill={C.grey} stroke={C.ink} strokeWidth={5} />
            </g>
          ))}
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <Stick
            key={i}
            x={420 + i * 230}
            y={820}
            scale={1.3}
            {...LEGIONARY}
            item="none"
            shield="none"
            pack
            pose={walkPose(f * 0.3 + i * 0.7, amp, POSES.burdened)}
          />
        ))}
        <Pop f={f} at={at("twenty")} x={520} y={200}>
          <Txt x={0} y={0} size={72} font="marker">
            20 Roman miles
          </Txt>
        </Pop>
        <Pop f={f} at={at("thirty")} x={1000} y={200}>
          <Txt x={0} y={0} size={60} color={C.grey}>
            ≈ 30 km
          </Txt>
        </Pop>
        <Pop f={f} at={at("five")} x={1420} y={200}>
          <Txt x={0} y={0} size={72} font="marker" color={C.roman}>
            in 5 hours
          </Txt>
        </Pop>
        <Stamp f={f} at={at("build")} x={960} y={420} text="YOU BUILD." size={110} />
      </Shot>

      <Shot f={f} from={camp} to={tentScene}>
        <rect x={0} y={0} width={1920} height={1080} fill="#B7C79A" />
        <Pop f={f} at={camp} x={960} y={90}>
          <Txt x={0} y={0} size={64} font="marker">
            EVERY NIGHT: A NEW FORT
          </Txt>
        </Pop>
        <g transform="translate(960 580) scale(0.92)">
          <DrawPath d="M -420 -380 L 420 -380 L 420 380 L -420 380 Z" p={prog(f, at("ditch"), 30)} stroke={C.mud} width={34} />
          <DrawPath d="M -380 -340 L 380 -340 L 380 340 L -380 340 Z" p={prog(f, at("rampart"), 30)} stroke="#9C7B4F" width={26} />
          {f >= at("stakes")
            ? Array.from({ length: 64 }).map((_, i) => {
                const side = Math.floor(i / 16);
                const t = ((i % 16) + 0.5) / 16;
                const p = prog(f, at("stakes") + i * 0.6, 6);
                const pos =
                  side === 0 ? [-380 + t * 760, -340] : side === 1 ? [380, -340 + t * 680] : side === 2 ? [380 - t * 760, 340] : [-380, 340 - t * 680];
                return <circle key={i} cx={pos[0]} cy={pos[1]} r={9 * p} fill={C.wood} stroke={C.ink} strokeWidth={2} />;
              })
            : null}
          {Array.from({ length: 30 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            return (
              <Pop key={i} f={f} at={at("tents") + i * 2} x={-275 + col * 110} y={-230 + row * 115}>
                <path d="M -36 24 L 0 -28 L 36 24 Z" fill="#B48A5E" stroke={C.ink} strokeWidth={4} />
              </Pop>
            );
          })}
        </g>
        <Pop f={f} at={at("ditch")} x={250} y={200}>
          <Txt x={0} y={0} size={48} color={C.mud}>
            ditch
          </Txt>
        </Pop>
        <Pop f={f} at={at("rampart")} x={250} y={280}>
          <Txt x={0} y={0} size={48} color="#7A5B33">
            rampart
          </Txt>
        </Pop>
        <Pop f={f} at={at("stakes")} x={250} y={360}>
          <Txt x={0} y={0} size={48} color={C.wood}>
            stakes
          </Txt>
        </Pop>
        <Pop f={f} at={at("same")} x={1660} y={300}>
          <Txt x={0} y={0} size={48}>
            same layout,
          </Txt>
          <Txt x={0} y={60} size={48}>
            every night
          </Txt>
        </Pop>
        <rect x={0} y={0} width={1920} height={1080} fill={C.night} opacity={night * 0.5} />
      </Shot>

      <Shot f={f} from={tentScene} to={end + 20}>
        <Ground y={820} />
        <Tent x={430} y={820} s={2.6} />
        {Array.from({ length: 8 }).map((_, i) => (
          <Pop key={i} f={f} at={at("seven") + (i === 0 ? -20 : 0) + i * 3} x={800 + i * 140} y={820}>
            <Stick x={0} y={0} scale={1.05} head="roman" tunic={i === 0 ? C.roman : "#C76A5E"} pose={POSES.stand} />
          </Pop>
        ))}
        <Pop f={f} at={sen(5) + 4} x={800} y={430}>
          <Txt x={0} y={0} size={46} color={C.roman}>
            you
          </Txt>
        </Pop>
        <Stamp f={f} at={at("contubernium")} x={1290} y={200} text="CONTUBERNIUM" size={80} />
        <Pop f={f} at={at("tent", 2)} x={1290} y={320}>
          <Txt x={0} y={0} size={50}>
            8 men, 1 tent, 1 mule
          </Txt>
        </Pop>
        <Fade o={prog(f, at("mule"), 12)}>
          <Mule x={190} y={1000} s={0.9} />
        </Fade>
        <Pop f={f} at={at("family")} x={1290} y={470}>
          <Heart x={0} y={0} s={1.6} crack={prog(f, at("allowed"), 14)} />
        </Pop>
        <Pop f={f} at={at("marry")} x={1700} y={480}>
          <circle r={50} fill="none" stroke={C.gold} strokeWidth={14} />
          <Cross x={0} y={0} s={1.5} p={prog(f, at("marry") + 6, 14)} />
          <Txt x={0} y={110} size={44} color={C.roman}>
            no marriage
          </Txt>
        </Pop>
      </Shot>
    </Stage>
  );
};
