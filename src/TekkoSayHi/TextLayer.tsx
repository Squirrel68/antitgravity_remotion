import { interpolate, useCurrentFrame } from "remotion";
import React from "react";

export const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();

  // Text appears at frame 60 (when voice starts) and types out character by character
  const textStartFrame = 60;
  const textDuration = 60; // 2 seconds to type out "Tekko Say Hi" (12 characters)
  const text = "Tekko Say Hi";

  const charsToShow = interpolate(
    frame,
    [textStartFrame, textStartFrame + textDuration],
    [0, text.length],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const visibleText = text.substring(0, Math.floor(charsToShow));

  // CRT flicker effect - opacity oscillates between 0.8 and 1.0
  const flickerOpacity = interpolate(
    Math.sin(frame * 0.5),
    [-1, 1],
    [0.8, 1.0],
  );

  // Text fade out at frame 120
  const fadeOutStart = 120;
  const fadeOutDuration = 30;
  const textOpacity = interpolate(
    frame,
    [fadeOutStart, fadeOutStart + fadeOutDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Only show text between frame 60 and 150
  if (frame < textStartFrame || frame > fadeOutStart + fadeOutDuration) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {/* Typewriter text on cassette label */}
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          fontFamily:
            "'Courier Prime', 'IBM Plex Mono', 'Courier New', monospace",
          margin: 0,
          letterSpacing: "0.1em",
          color: "#00ff88", // Vintage green
          textTransform: "uppercase",
          opacity: textOpacity * flickerOpacity,
          textShadow: `
            0 0 10px rgba(0, 255, 136, 0.8),
            0 0 20px rgba(0, 255, 136, 0.4)
          `,
          marginTop: -20,
        }}
      >
        {visibleText}
        {/* Blinking cursor while typing */}
        {frame < textStartFrame + textDuration && (
          <span
            style={{
              opacity: Math.floor((frame % 20) / 10) === 0 ? 1 : 0,
            }}
          >
            _
          </span>
        )}
      </div>
    </div>
  );
};
