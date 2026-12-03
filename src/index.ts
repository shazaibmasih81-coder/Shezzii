
import React from "react";
import { registerRoot, Composition, AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const characterEntrance = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const characterX = interpolate(characterEntrance, [0, 1], [-300, 350]);
  const captionHighlight = frame > 45 ? "#F59E0B" : "#FFFFFF";

  return (
    <AbsoluteFill style={{ backgroundColor: "#1A1A24", overflow: "hidden" }}>
      {/* Background Gradient */}
      <div style={{ position: "absolute", width: "100%", height: "100%" }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2C1654" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#skyGrad)" />
        </svg>
      </div>

      {/* Animated Character */}
      <div style={{ position: "absolute", bottom: 120, left: 0, transform: `translateX(${characterX}px)` }}>
        <svg width="350" height="600" viewBox="0 0 200 400">
          <path d="M60,180 L140,180 L160,380 L40,380 Z" fill="#991B1B" />
          <rect x="80" y="100" width="40" height="80" fill="#FDE047" />
          <circle cx="100" cy="70" r="35" fill="#E5C07B" />
        </svg>
      </div>

      {/* Caption Text */}
      <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center" }}>
        <span style={{ fontFamily: "sans-serif", fontSize: 48, fontWeight: 800, color: "#FFFFFF", backgroundColor: "rgba(0,0,0,0.65)", padding: "12px 28px", borderRadius: "8px" }}>
          The empire faced a <span style={{ color: captionHighlight }}>new era</span>.
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={Scene1}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);
          
