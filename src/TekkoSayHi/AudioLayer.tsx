import { Audio, interpolate, useCurrentFrame, staticFile } from "remotion";
import React from "react";

export const AudioLayer: React.FC = () => {
  const frame = useCurrentFrame();

  // Music fade-in: Frame 60-90 (volume 0 to 1) - starts when text appears
  const musicStartFrame = 60;
  const musicFadeInDuration = 30;
  const musicVolume = interpolate(
    frame,
    [musicStartFrame, musicStartFrame + musicFadeInDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <>
      {/* Frame 0: Cassette Insert Sound */}
      <Audio
        src={staticFile("assets/cassette-insert.mp3")}
        startFrom={0}
        endAt={30}
        volume={0.7}
      />

      {/* Frame 60 (2s): Background Music starts when text appears */}
      {frame >= 60 && (
        <Audio
          src={staticFile("assets/music.mp3")}
          startFrom={0}
          volume={musicVolume}
          loop
        />
      )}
    </>
  );
};
