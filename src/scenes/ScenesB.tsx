import React from "react";
import { interpolate } from "remotion";
import { C } from "../lib/theme";
import { useScene, prog, lerp, rand } from "../lib/timing";
import { Stage, Shot } from "../lib/Stage";
import { Stick, POSES, LEGIONARY, GERMAN, walkPose, mixPose, ItemShape } from "../lib/Stick";
import {
  Pop,
  Txt,
  Stamp,
  DrawPath,
  Ground,
  Forest,

  Coin,
  Check,
  Cross,
  Longhouse,
  Cow,
  Wagon,
  Horse,
  Heart,
  LensRing,
  Fade,
} from "../lib/Draw";

// Stylised map of the Rhine frontier, shared by several scenes
export const RHINE = "M 840 40 C 800 180 880 300 820 420 C 770 520 860 640 800 760 C 760 860 830 960 790 1080";

export const MapBase: React.FC<{ f: number; draw?: number; tint?: string }> = ({ f, draw = 0, tint }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#EADBB8" />
    <rect x={40} y={40} width={1840} height={1000} rx={20} fill="none" stroke="#B59C6B" strokeWidth={6} strokeDasharray="20 14" />
    {/* forest stamps in Germania */}
    {Array.from({ length: 34 }).map((_, i) => {
      const x = 960 + rand(i * 2.1) * 860;
      const y = 120 + rand(i * 5.3) * 840;
      return <path key={i} d={`M ${x - 22} ${y + 20} L ${x} ${y - 26} L ${x + 22} ${y + 20} Z`} fill={tint ?? "#7C9A5E"} stroke="#4F6B39" strokeWidth={3} />;
    })}
    <DrawPath d={RHINE} p={draw > 0 ? prog(f, draw, 30) : 1} stroke={C.water} width={16} />
    <Txt x={700} y={300} size={44} color={C.water} rotate={-70}>
      RHINE
    </Txt>
    <Txt x={430} y={560} size={70} color="#9C8556" font="marker">
      GAUL
    </Txt>
    <Txt x={1420} y={140} size={70} color="#5E7A45" font="marker">
      GERMANIA
    </Txt>
  </g>
);

const EagleMarker: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ItemShape item="eagle" color={C.ink} />
    {label ? (
      <Txt x={0} y={110} size={46} font="marker" color={C.roman}>
        {label}
      </Txt>
    ) : null}
  </g>
);

// ---------------------------------------------------------------- s05 pay & discipline
export const S05: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const whack = sen(3);
  const guard = sen(4);
  const deci = sen(5);
  const deductions = ["food", "clothing", "boots", "bedding", "burial"];
  const coinsGone = deductions.filter((w) => f >= at(w)).length;
  const count = Math.round(225 * prog(f, at("two"), 30, (t) => t));
  const swing = Math.max(0, Math.sin((f - whack) * 0.3));

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={whack}>
        <Pop f={f} at={0} x={960} y={200} out={at("two")}>
          <Txt x={0} y={0} size={180} font="marker" color={C.roman}>
            ?
          </Txt>
        </Pop>
        <Pop f={f} at={at("two")} x={560} y={180}>
          <Txt x={0} y={0} size={100} font="marker">
            {`${count} denarii`}
          </Txt>
          <Txt x={0} y={80} size={46} color={C.grey}>
            per year
          </Txt>
        </Pop>
        {Array.from({ length: 15 }).map((_, i) => {
          const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : i < 14 ? 3 : 4;
          const idx = [0, 5, 9, 12, 14][row];
          const n = [5, 4, 3, 2, 1][row];
          const x = 560 + (i - idx - (n - 1) / 2) * 62;
          const y = 820 - row * 48;
          // the top coins leave first, three per deduction
          const leaveIdx = 14 - i;
          const leaveAt = leaveIdx < coinsGone * 3 ? at(deductions[Math.floor(leaveIdx / 3)]) : Infinity;
          const fly = leaveAt === Infinity ? 0 : prog(f, leaveAt, 18);
          return (
            <Pop key={i} f={f} at={at("two") + i * 2} x={x + fly * 600} y={y - fly * 300}>
              <g opacity={1 - fly}>
                <Coin x={0} y={0} r={28} />
              </g>
            </Pop>
          );
        })}
        {deductions.map((w, i) => (
          <Pop key={w} f={f} at={at(w)} x={1380} y={300 + i * 100}>
            <Txt x={0} y={0} size={54} color={C.roman}>
              {w === "burial" ? "− burial fund" : `− ${w}`}
            </Txt>
          </Pop>
        ))}
        <Pop f={f} at={at("friends")} x={1380} y={840}>
          <Txt x={0} y={0} size={40} color={C.grey}>
            (so your friends can bury you)
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={whack} to={guard}>
        <Ground y={820} />
        <Stick
          x={1050}
          y={820}
          scale={1.7}
          face={-1}
          head="centurion"
          tunic={C.roman}
          cloak={C.romanDark}
          item="vine"
          pose={mixPose(POSES.oath, { ...POSES.point, ra: 60, re: 30, lean: 10 }, swing)}
          eye="angry"
        />
        <Stick x={760} y={820} scale={1.6} {...LEGIONARY} item="none" shield="none" pose={{ ...POSES.shrug, lean: -12 * swing }} />
        {swing > 0.85 ? (
          <Txt x={760} y={360} size={90} font="marker" color={C.roman} rotate={-8}>
            WHACK!
          </Txt>
        ) : null}
        <Pop f={f} at={at("vine")} x={1300} y={300}>
          <Txt x={0} y={0} size={50}>
            the centurion's vine stick
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={guard} to={deci}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.night} />
        <Ground y={820} color="#0D1018" fill="#2A3140" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={rand(i) * 1920} cy={rand(i * 3) * 400} r={2 + rand(i * 9) * 2} fill="#E8E2C8" />
        ))}
        <Stick x={760} y={820} scale={1.6} {...LEGIONARY} shield="none" item="pilum" itemAngle={170} pose={POSES.sit} eye="closed" color="#E8E2C8" tunic="#7E1F19" />
        <Txt x={860 + Math.sin(f * 0.1) * 10} y={400 - ((f - guard) % 40)} size={60} color="#E8E2C8">
          z z z
        </Txt>
        {[0, 1, 2].map((i) => (
          <Pop key={i} f={f} at={at("beat") + i * 4} x={1250 + i * 160} y={820}>
            <Stick x={0} y={0} scale={1.4} face={-1} {...LEGIONARY} shield="none" item="club" pose={POSES.oath} eye="angry" color="#E8E2C8" tunic="#7E1F19" />
          </Pop>
        ))}
        <Pop f={f} at={at("asleep")} x={960} y={160}>
          <Txt x={0} y={0} size={60} color="#E8E2C8">
            asleep on guard duty
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={deci} to={end + 20}>
        <Ground y={820} />
        {Array.from({ length: 10 }).map((_, i) => {
          const chosen = i === 6;
          const hl = chosen ? prog(f, at("one") + 6, 10) : 0;
          return (
            <Stick
              key={i}
              x={240 + i * 160}
              y={820}
              scale={1.15}
              head="roman"
              tunic={chosen && hl > 0.5 ? C.roman : "#C9B9A3"}
              pose={POSES.stand}
              eye={chosen && f > at("killed") ? "closed" : "open"}
              opacity={chosen ? lerp(1, 0.5, prog(f, at("killed") + 10, 20)) : 1}
            />
          );
        })}
        <Pop f={f} at={at("one") + 6} x={240 + 6 * 160} y={450}>
          <path d="M 0 0 L -26 -40 L 26 -40 Z" fill={C.roman} />
          <Txt x={0} y={-80} size={56} color={C.roman}>
            1 in 10
          </Txt>
        </Pop>
        <Stamp f={f} at={at("decimation")} x={960} y={200} text="DECIMATION" size={100} />
        <Pop f={f} at={at("rare")} x={480} y={420}>
          <Txt x={0} y={0} size={56}>
            rare...
          </Txt>
        </Pop>
        <Pop f={f} at={at("stories")} x={480} y={500}>
          <Txt x={0} y={0} size={56}>
            ...but never forgotten
          </Txt>
        </Pop>
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s06 Germania, Varus & Arminius
export const S06: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const mapAt = sen(1);
  const court = sen(3);
  const arm = sen(4);
  const mistake = at("mistake");
  const red = prog(f, mistake, 12);

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={mapAt}>
        <Pop f={f} at={0} x={960} y={420}>
          <Txt x={0} y={0} size={80}>
            six years later
          </Txt>
        </Pop>
        <Pop f={f} at={at("summer")} x={960} y={600}>
          <Txt x={0} y={0} size={170} font="marker" color={C.roman}>
            9 AD
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={mapAt} to={court}>
        <MapBase f={f} draw={mapAt} />
        <Pop f={f} at={at("eighteenth")} x={1250} y={520}>
          <EagleMarker x={0} y={0} s={1.2} label="LEGIO XVIII" />
        </Pop>
        <Pop f={f} at={at("east")} x={1100} y={900}>
          <Txt x={0} y={0} size={50}>
            east of the Rhine
          </Txt>
        </Pop>
        <Pop f={f} at={at("tamed")} x={1450} y={300}>
          <rect x={-200} y={-30} width={400} height={60} rx={30} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
          <rect x={-195} y={-25} width={390 * 0.9 * prog(f, at("tamed") + 6, 20)} height={50} rx={25} fill={C.roman} />
          <Txt x={0} y={-70} size={46}>
            "nearly tamed"
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={court} to={end + 20}>
        <Ground y={820} />
        <rect x={360} y={640} width={300} height={28} fill={C.wood} stroke={C.ink} strokeWidth={5} />
        <line x1={385} y1={668} x2={385} y2={820} stroke={C.ink} strokeWidth={7} />
        <line x1={635} y1={668} x2={635} y2={820} stroke={C.ink} strokeWidth={7} />
        <Stick x={560} y={820} scale={1.7} head="general" tunic={C.roman} cloak={C.romanDark} pose={POSES.sit} />
        <Pop f={f} at={court} x={560} y={330}>
          <Txt x={0} y={0} size={54} font="marker" color={C.roman}>
            VARUS
          </Txt>
        </Pop>
        <Fade o={1 - prog(f, arm, 12)}>
          <Pop f={f} at={at("taxes")} x={420} y={560}>
            <Coin x={0} y={0} r={34} />
          </Pop>
          <Pop f={f} at={at("courts")} x={520} y={560}>
            <path d="M -30 10 L 30 -10 M 0 -30 L 0 30" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
          </Pop>
          {[0, 1, 2].map((i) => (
            <Pop key={i} f={f} at={at("treating") + i * 4} x={1150 + i * 220} y={820}>
              <Stick x={0} y={0} scale={1.4} face={-1} {...GERMAN} item="none" shield="none" pose={POSES.kneel} />
            </Pop>
          ))}
        </Fade>
        <Pop f={f} at={arm} x={1000} y={820}>
          <Stick
            x={0}
            y={0}
            scale={1.75}
            face={-1}
            head="german"
            beard
            tunic={C.roman}
            cloak={C.german}
            pose={POSES.stand}
            eye={red > 0.5 ? "angry" : "open"}
          />
          <Txt x={0} y={-500} size={54} font="marker" color={C.german}>
            ARMINIUS
          </Txt>
        </Pop>
        {[
          [sen(5), "served in the Roman army"],
          [sen(6), "speaks Latin"],
          [sen(7), "Roman citizen"],
        ].map(([t, label], i) => (
          <Pop key={i} f={f} at={t as number} x={1300} y={420 + i * 100}>
            <Check x={0} y={0} />
            <Txt x={40} y={4} size={50} anchor="start">
              {label}
            </Txt>
          </Pop>
        ))}
        <Pop f={f} at={at("trusts")} x={560} y={240}>
          <Heart x={0} y={0} s={1.4} crack={red} />
        </Pop>
        <rect x={0} y={0} width={1920} height={1080} fill={C.roman} opacity={red * 0.18} />
        <Stamp f={f} at={mistake} x={1350} y={180} text="MISTAKE" size={96} />
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s07 lens two: the Cherusci
export const S07: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const village = sen(1);
  const warriors = sen(5);
  const loyalty = sen(8);
  const night = sen(13);
  const iris = interpolate(f, [0, 40], [0, 1300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Stage dur={end} bg="#E7EBD9">
      <Shot f={f} from={0} to={village}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />
        <circle cx={960} cy={540} r={iris} fill="#E7EBD9" />
        <LensRing cx={960} cy={540} r={Math.max(1, iris)} color={C.german} width={22} />
        <Pop f={f} at={10} x={960} y={470}>
          <Txt x={0} y={0} size={70}>
            switching lenses
          </Txt>
          <Txt x={0} y={110} size={120} font="marker" color={C.german}>
            LENS 2
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={village} to={warriors}>
        <rect x={0} y={0} width={1920} height={1080} fill="#E7EBD9" />
        <Ground y={820} fill="#C9D3A8" />
        <Pop f={f} at={at("house")} x={1260} y={820}>
          <Longhouse x={0} y={0} s={1.15} />
        </Pop>
        {[0, 1, 2].map((i) => (
          <Pop key={i} f={f} at={at("family") + i * 4} x={960 + i * 70} y={820}>
            <Stick x={0} y={0} scale={0.7 + (i === 0 ? 0.25 : 0)} tunic="#9DB08A" pose={POSES.stand} />
          </Pop>
        ))}
        {[0, 1].map((i) => (
          <Pop key={i} f={f} at={at("cattle") + i * 5} x={1530 + i * 150} y={820}>
            <Cow x={0} y={0} s={0.8} face={-1} />
          </Pop>
        ))}
        <Stick x={480} y={820} scale={1.8} {...GERMAN} shield="none" item={f >= at("farmer") ? "hoe" : "none"} itemAngle={176} pose={POSES.hold} />
        <Pop f={f} at={at("cherusci")} x={480} y={330}>
          <Txt x={0} y={0} size={56} font="marker" color={C.german}>
            CHERUSCI
          </Txt>
        </Pop>
        <Pop f={f} at={at("farmer")} x={480} y={410}>
          <Txt x={0} y={0} size={48}>
            farmer first
          </Txt>
        </Pop>
        <Pop f={f} at={at("wealth")} x={1260} y={220}>
          <Txt x={0} y={0} size={60} font="marker">
            WEALTH = COWS
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={warriors} to={loyalty}>
        <rect x={0} y={0} width={1920} height={1080} fill="#E7EBD9" />
        <Ground y={820} fill="#C9D3A8" />
        <Fade o={1 - prog(f, at("war"), 12)}>
          <g transform="translate(960 600)">
            {[0, 1, 2, 3].map((i) => (
              <Stick key={i} x={-240 + i * 160} y={220} scale={1.2} {...LEGIONARY} pose={POSES.stand} />
            ))}
            <Cross x={0} y={60} s={4} p={prog(f, warriors + 10, 20)} />
            <Txt x={0} y={-330} size={60}>
              no professional army
            </Txt>
          </g>
        </Fade>
        {Array.from({ length: 6 }).map((_, i) => (
          <Pop key={i} f={f} at={at("every") + i * 5} x={300 + i * 260} y={820}>
            <Stick x={0} y={0} scale={1.4} {...GERMAN} pose={POSES.hold} tunic={i % 2 ? C.german : "#8C9F6E"} />
          </Pop>
        ))}
        <Pop f={f} at={at("framea")} x={560} y={220}>
          <Txt x={0} y={0} size={56}>
            spear = framea
          </Txt>
        </Pop>
        <Pop f={f} at={at("armour")} x={1360} y={220}>
          <Txt x={0} y={0} size={56} color={C.roman}>
            armour: none
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={loyalty} to={night}>
        <rect x={0} y={0} width={1920} height={1080} fill="#E7EBD9" />
        <g transform="translate(560 560)">
          {[
            ["chief", 330, "#C9B26A"],
            ["tribe", 230, "#A9C08A"],
            ["family", 120, "#F2E8C9"],
          ].map(([w, r, fill]) => (
            <Pop key={w as string} f={f} at={at(w as string, w === "chief" ? 0 : 1)} x={0} y={0}>
              <circle r={r as number} fill={fill as string} stroke={C.ink} strokeWidth={6} />
            </Pop>
          ))}
          <Pop f={f} at={at("family", 1)} x={0} y={0}>
            <Txt x={0} y={0} size={46}>
              family
            </Txt>
          </Pop>
          <Pop f={f} at={at("tribe", 1)} x={0} y={-175}>
            <Txt x={0} y={0} size={46}>
              tribe
            </Txt>
          </Pop>
          <Pop f={f} at={at("chief")} x={0} y={-282}>
            <Txt x={0} y={0} size={46}>
              chief
            </Txt>
          </Pop>
        </g>
        <Pop f={f} at={loyalty} x={560} y={110}>
          <Txt x={0} y={0} size={64} font="marker" color={C.german}>
            LOYALTY
          </Txt>
        </Pop>
        <Pop f={f} at={at("taking")} x={1380} y={250}>
          <Txt x={0} y={0} size={56}>
            and Rome keeps taking:
          </Txt>
        </Pop>
        <Stamp f={f} at={sen(10)} x={1380} y={420} text="TAXES" size={80} rotate={-5} />
        <Stamp f={f} at={sen(11)} x={1380} y={580} text="TRIBUTE" size={80} rotate={4} />
        <Stamp f={f} at={sen(12)} x={1380} y={740} text="ROMAN JUDGES" size={70} rotate={-3} />
      </Shot>

      <Shot f={f} from={night} to={end + 20}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.night} />
        <Forest y={800} count={9} seed={14} fill="#1F2B22" stroke="#0E130F" />
        <Ground y={820} color="#0D1018" fill="#232A36" />
        {/* campfire */}
        <g transform="translate(960 820)">
          <path
            d={`M -40 0 C -50 -60 -10 -80 0 ${-130 - Math.sin(f * 0.6) * 12} C 10 -80 50 -60 40 0 Z`}
            fill="#F0A030"
          />
          <path d={`M -18 0 C -20 -40 0 -50 0 ${-80 - Math.sin(f * 0.8) * 8} C 4 -50 20 -40 18 0 Z`} fill="#F7D46B" />
          <circle r={260} fill="#F0A030" opacity={0.08} />
        </g>
        {[0, 1, 2].map((i) => (
          <Stick key={i} x={640 + i * 130} y={820} scale={1.2} {...GERMAN} item="none" shield="none" pose={POSES.sit} color="#E8E2C8" tunic={C.germanDark} />
        ))}
        <Stick
          x={1220}
          y={820}
          scale={1.6}
          face={-1}
          head="german"
          beard
          tunic={C.roman}
          cloak={C.german}
          pose={mixPose(POSES.point, POSES.stand, (Math.sin(f * 0.15) + 1) / 2)}
          color="#E8E2C8"
          eye={f >= sen(14) ? "angry" : "open"}
        />
        <Pop f={f} at={at("arminius")} x={1220} y={330}>
          <Txt x={0} y={0} size={54} font="marker" color="#A9C08A">
            ARMINIUS
          </Txt>
        </Pop>
        <Pop f={f} at={at("quietly")} x={1220} y={400}>
          <Txt x={0} y={0} size={44} color="#E8E2C8">
            (whispering)
          </Txt>
        </Pop>
        <Stamp f={f} at={sen(14)} x={600} y={220} text="A PLAN" size={90} color="#F0A030" />
      </Shot>
    </Stage>
  );
};

// ---------------------------------------------------------------- s08 the trap is set
export const S08: React.FC = () => {
  const { f, sen, at, end } = useScene();
  const column = sen(3);
  const rides = at("rides");
  const returns = sen(5);
  const turn = sen(6);
  const scroll = (f * 4) % 400;
  const horseX = interpolate(f, [rides, rides + 60], [1250, 2200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const red = prog(f, turn, 12);

  return (
    <Stage dur={end}>
      <Shot f={f} from={0} to={column}>
        <MapBase f={f} />
        <EagleMarker x={1400} y={430} s={0.9} />
        <Pop f={f} at={at("west")} x={1050} y={330}>
          <circle r={50} fill={C.roman} stroke={C.ink} strokeWidth={5} opacity={0.8 + 0.2 * Math.sin(f * 0.4)} />
          <Txt x={0} y={4} size={70} font="marker" color="#FFF">
            !
          </Txt>
          <Txt x={0} y={-90} size={44} color={C.roman}>
            "a revolt!"
          </Txt>
        </Pop>
        <DrawPath d="M 1400 520 C 1300 640 1150 700 1000 760 C 950 780 900 800 860 820" p={prog(f, at("winter"), 40)} stroke={C.roman} width={10} />
        <Pop f={f} at={at("winter")} x={1010} y={880}>
          <Txt x={0} y={0} size={46}>
            route to winter quarters
          </Txt>
        </Pop>
        {["seventeenth", "eighteenth", "nineteenth"].map((w, i) => (
          <Pop key={w} f={f} at={at(w)} x={1350 + i * 160} y={700}>
            <rect x={-60} y={-40} width={120} height={80} fill={C.roman} stroke={C.ink} strokeWidth={5} />
            <Txt x={0} y={2} size={44} color="#FFF" font="marker">
              {["XVII", "XVIII", "XIX"][i]}
            </Txt>
          </Pop>
        ))}
        <Pop f={f} at={at("auxiliaries")} x={1500} y={850}>
          <Txt x={0} y={0} size={42}>
            + auxiliaries, servants, wagons, mules
          </Txt>
        </Pop>
      </Shot>

      <Shot f={f} from={column} to={end + 20}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />
        <Forest y={640} count={12} seed={5} scale={0.9} />
        <Ground y={880} />
        {/* the long column: small marchers and wagons scrolling past */}
        <g transform={`translate(${-scroll} 0)`}>
          {Array.from({ length: 28 }).map((_, i) =>
            i % 7 === 3 ? (
              <Wagon key={i} x={i * 80} y={880} s={0.5} />
            ) : (
              <Stick key={i} x={i * 80} y={880} scale={0.55} {...LEGIONARY} item="none" pose={walkPose(f * 0.3 + i, 1)} />
            ),
          )}
        </g>
        <Pop f={f} at={at("kilometres")} x={960} y={970}>
          <Txt x={0} y={0} size={48}>
            a column kilometres long
          </Txt>
        </Pop>
        {/* Arminius rides off, then returns with warriors */}
        <Fade o={1 - prog(f, rides + 50, 8)}>
          <Horse x={horseX} y={700} s={1.1} phase={f > rides ? f * 0.5 : 0} />
          <Stick x={horseX + 10} y={620} scale={1.1} head="german" beard tunic={C.roman} cloak={C.german} pose={POSES.sit} />
        </Fade>
        <Pop f={f} at={rides} x={1250} y={240}>
          <Txt x={0} y={0} size={50}>
            "I'll bring allied warriors"
          </Txt>
        </Pop>
        {Array.from({ length: 9 }).map((_, i) => (
          <Pop key={i} f={f} at={returns + 10 + i * 4} x={1000 + i * 100} y={640 - (i % 2) * 30}>
            <Stick x={0} y={0} scale={0.9} face={-1} {...GERMAN} pose={POSES.hold} color={lerp(0, 1, red) > 0.5 ? "#2A0E0B" : C.ink} eye={red > 0.5 ? "angry" : "open"} />
          </Pop>
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill={C.roman} opacity={red * 0.2} />
        <Stamp f={f} at={turn} x={520} y={200} text="NOT FOR ROME" size={90} />
      </Shot>
    </Stage>
  );
};


