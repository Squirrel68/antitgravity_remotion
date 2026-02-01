import { interpolate, useCurrentFrame } from "remotion";
import React from "react";

export const Effects: React.FC = () => {
  const frame = useCurrentFrame();

  // Vignette effect appears briefly at start (frames 0-30), then fades
  const vignetteOpacity = interpolate(
    frame,
    [0, 15, 30, 45],
    [0, 0.6, 0.4, 0.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {/* Vignette Effect (dark corners) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 100%)",
          opacity: vignetteOpacity,
        }}
      />

      {/* VCR Scanlines */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.05) 50%)",
          backgroundSize: "100% 4px",
          pointerEvents: "none",
          opacity: 0.4,
        }}
      />

      {/* Noise / Grain */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          opacity: 0.15,
        }}
      >
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Subtle Chromatic Aberration */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle, rgba(255,0,0,0.02) 0%, rgba(0,0,255,0.02) 100%)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};
