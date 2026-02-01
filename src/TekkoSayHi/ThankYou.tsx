import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import React from "react";

export const ThankYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spring animation for text entrance
  const scale = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const opacity = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 10,
    },
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#1a1a1a",
      }}
    >
      {/* Thank You Text */}
      <h1
        style={{
          fontSize: 80,
          fontWeight: 900,
          fontFamily: "'Inter', 'Montserrat', sans-serif",
          color: "#00ff88",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          margin: 0,
          transform: `scale(${scale})`,
          opacity: opacity,
          textShadow: `
            0 0 20px rgba(0, 255, 136, 0.6),
            0 0 40px rgba(0, 255, 136, 0.3)
          `,
        }}
      >
        Thank for Watching
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: 32,
          fontFamily: "'Courier Prime', 'IBM Plex Mono', monospace",
          color: "#cbd5e0",
          marginTop: 30,
          opacity: opacity * 0.8,
          letterSpacing: "0.05em",
        }}
      >
        Tekko Say Hi
      </p>
    </div>
  );
};
