import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import React from "react";
import { AudioVisualizer } from "./AudioVisualizer";

export const Cassette: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Slide in from top (0-30 frames)
  const slideY = spring({
    frame,
    fps,
    from: -600,
    to: 0,
    config: {
      damping: 15,
      stiffness: 100,
    },
  });

  // Phase 2: Play button press (30-60 frames)
  const playButtonScale = spring({
    frame: frame - 30,
    fps,
    from: 1,
    to: 0.85,
    config: {
      damping: 8,
      stiffness: 200,
    },
  });

  // Reels start spinning at frame 30, spin up quickly
  const reelStartFrame = 30;
  const reelSpinUp = interpolate(
    frame,
    [reelStartFrame, reelStartFrame + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Rotation speed increases from 0 to normal speed
  const rotationSpeed = reelSpinUp * (frame - reelStartFrame);
  const rotation = frame >= reelStartFrame ? (rotationSpeed * 12) % 360 : 0;

  // Phase 3: Breathing animation (120+ frames)
  const breathingScale = interpolate(
    Math.sin((frame - 120) * 0.05),
    [-1, 1],
    [1.0, 1.02],
  );
  const finalScale = frame >= 120 ? breathingScale : 1;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${slideY}px) scale(${finalScale})`,
      }}
    >
      {/* SVG Cassette Body */}
      <svg
        width="600"
        height="380"
        viewBox="0 0 600 380"
        style={{
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))",
        }}
      >
        {/* Main cassette body */}
        <rect x="0" y="0" width="600" height="380" rx="20" fill="#2d3748" />

        {/* Screw holes */}
        <circle cx="15" cy="15" r="5" fill="#111" />
        <circle cx="585" cy="15" r="5" fill="#111" />
        <circle cx="15" cy="365" r="5" fill="#111" />
        <circle cx="585" cy="365" r="5" fill="#111" />

        {/* Label area - dark background */}
        <rect x="30" y="70" width="540" height="240" rx="10" fill="#1a202c" />

        {/* Inner label area - slightly lighter */}
        <rect x="40" y="80" width="520" height="220" rx="8" fill="#2d3748" />

        {/* Cutout window for reels */}
        <rect x="140" y="155" width="320" height="100" rx="50" fill="#1a1a1a" />
        <rect x="145" y="160" width="310" height="90" rx="45" fill="#0a0a0a" />

        {/* Left Reel */}
        <g transform={`translate(220, 205)`}>
          <Reel rotation={rotation} />
        </g>

        {/* Right Reel */}
        <g transform={`translate(380, 205)`}>
          <Reel rotation={rotation} />
        </g>

        {/* Tape between reels */}
        <rect
          x="250"
          y="195"
          width="100"
          height="20"
          fill="#4a5568"
          opacity="0.6"
        />

        {/* Bottom section with buttons */}
        <path d="M 180 330 L 420 330 L 450 380 L 150 380 Z" fill="#1a202c" />

        {/* Play button (center bottom) */}
        <g
          transform={`translate(300, 355) scale(${frame >= 30 && frame <= 60 ? playButtonScale : 1})`}
        >
          <circle cx="0" cy="0" r="12" fill="#4a5568" />
          <path d="M -4 -6 L -4 6 L 6 0 Z" fill="#cbd5e0" />
        </g>

        {/* Other control buttons */}
        <rect x="250" y="345" width="15" height="20" rx="2" fill="#4a5568" />
        <rect x="335" y="345" width="15" height="20" rx="2" fill="#4a5568" />
      </svg>

      {/* Audio Visualizer in label area */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 380,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AudioVisualizer />
      </div>
    </div>
  );
};

const Reel: React.FC<{ rotation: number }> = ({ rotation }) => {
  return (
    <g transform={`rotate(${rotation})`}>
      {/* Outer circle */}
      <circle
        cx="0"
        cy="0"
        r="30"
        fill="none"
        stroke="#4a5568"
        strokeWidth="4"
      />

      {/* Spokes/teeth */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <rect
          key={deg}
          x="-4"
          y="-25"
          width="8"
          height="20"
          fill="#4a5568"
          transform={`rotate(${deg})`}
        />
      ))}

      {/* Inner hub */}
      <circle cx="0" cy="0" r="8" fill="#4a5568" />

      {/* Center hole */}
      <circle cx="0" cy="0" r="3" fill="#0a0a0a" />
    </g>
  );
};
