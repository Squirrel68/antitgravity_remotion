import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import React from "react";
import { Cassette } from "./Cassette";
import { TextLayer } from "./TextLayer";
import { Effects } from "./Effects";
import { ThankYou } from "./ThankYou";

export const TekkoSayHiComposition: React.FC = () => {
  const frame = useCurrentFrame();

  // Cassette insert sound (0-30 frames)
  const cassetteInsertVolume = frame < 30 ? 0.7 : 0;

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
    <AbsoluteFill>
      {/* Scene 1: Main Intro (0-450 frames / 0-15s) */}
      <Sequence from={0} durationInFrames={450}>
        <AbsoluteFill style={{ backgroundColor: "#1a1a1a" }}>
          <Cassette />
          <TextLayer />
          <Effects />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2: Thank You (450-600 frames / 15-20s) */}
      <Sequence from={450} durationInFrames={150}>
        <ThankYou />
        <Effects />
      </Sequence>

      {/* Continuous audio throughout both scenes */}
      {/* Cassette insert sound */}
      {frame < 30 && (
        <Audio
          src={staticFile("assets/cassette-insert.mp3")}
          startFrom={0}
          volume={cassetteInsertVolume}
        />
      )}

      {/* Background music - starts at frame 60, continues through both scenes */}
      {frame >= 60 && (
        <Audio
          src={staticFile("assets/music.mp3")}
          startFrom={0}
          volume={musicVolume}
          loop
        />
      )}
    </AbsoluteFill>
  );
};
