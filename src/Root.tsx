import { Composition, Folder } from "remotion";
import { SingleScene, Video, sceneDuration, totalFrames } from "./Video";
import { SCENE_IDS } from "./lib/timing";
import { Thumbnail } from "./Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Ep01" component={Video} durationInFrames={totalFrames()} fps={30} width={1920} height={1080} />
      <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1280} height={720} />
      <Folder name="Scenes">
        {SCENE_IDS.map((id) => (
          <Composition
            key={id}
            id={`Scene-${id}`}
            component={SingleScene}
            defaultProps={{ id }}
            durationInFrames={sceneDuration(id)}
            fps={30}
            width={1920}
            height={1080}
          />
        ))}
      </Folder>
    </>
  );
};
