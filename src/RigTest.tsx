import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "./lib/theme";
import { Stick, POSES, LEGIONARY, GERMAN, walkPose } from "./lib/Stick";
import { Ground, Tree, Cow, Mule, Txt, Coin, Horse, Wagon, Tent } from "./lib/Draw";

export const RigTest = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.paper }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Ground y={820} />
        <Tree x={120} y={820} />
        <Stick x={300} y={820} {...LEGIONARY} pose={POSES.stand} />
        <Stick x={480} y={820} {...LEGIONARY} pose={walkPose(f * 0.25)} pack />
        <Stick x={660} y={820} {...GERMAN} pose={POSES.hold} />
        <Stick x={840} y={820} head="general" cloak={C.roman} tunic={C.roman} pose={POSES.oath} />
        <Stick x={1020} y={820} head="laurel" tunic={C.purple} pose={POSES.point} />
        <Stick x={1200} y={820} head="centurion" tunic={C.roman} item="vine" pose={POSES.oath} />
        <Stick x={1380} y={820} pose={POSES.sit} eye="closed" />
        <Stick x={1560} y={820} {...LEGIONARY} pose={POSES.burdened} pack />
        <Cow x={300} y={1040} s={0.7} />
        <Mule x={600} y={1040} s={0.7} />
        <Horse x={900} y={1040} s={0.7} />
        <Wagon x={1200} y={1040} s={0.7} />
        <Tent x={1500} y={1040} s={0.7} />
        <Coin x={1750} y={950} />
        <Txt x={960} y={120} size={90} font="marker">
          LIFE AS A ROMAN LEGIONARY
        </Txt>
      </svg>
    </AbsoluteFill>
  );
};
