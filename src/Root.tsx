import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { TekkoSayHiComposition } from "./TekkoSayHi";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TekkoSayHi"
        component={TekkoSayHiComposition}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
