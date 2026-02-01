import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { staticFile, useCurrentFrame } from "remotion";
import React from "react";

export const AudioVisualizer: React.FC = () => {
  const frame = useCurrentFrame();

  // Try to load music file for visualization (after frame 150)
  const audioData = useAudioData(staticFile("assets/music.mp3"));

  if (!audioData) {
    return null;
  }

  const visualization = visualizeAudio({
    fps: 30,
    frame: Math.max(0, frame - 60), // Offset for music start at frame 60
    audioData,
    numberOfSamples: 32, // Must be power of 2 for FFT
  });

  // Show visualizer during music playback (60+ frames)
  const isActive = frame >= 60;

  if (!isActive) {
    return null;
  }

  return (
    <svg
      width="480"
      height="80"
      viewBox="0 0 480 80"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: 0.5,
      }}
    >
      {visualization.map((value: number, index: number) => {
        const barWidth = 480 / 32;
        const barHeight = value * 60; // Scale to max 60px height
        const x = index * barWidth + barWidth / 4;
        const y = 40 - barHeight / 2;

        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={barWidth / 2}
            height={Math.max(barHeight, 2)}
            fill="#00ff88"
            rx="2"
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
};
