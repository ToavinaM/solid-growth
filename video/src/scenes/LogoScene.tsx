import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, logos, slogan } from "../theme";
import { fontFamily } from "../fonts";

export const LogoScene: React.FC<{ appel?: string }> = ({ appel }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const t = spring({ frame: frame - 15, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{ backgroundColor: colors.fond, justifyContent: "center", alignItems: "center", fontFamily }}
    >
      <Img src={staticFile(logos.complet)} style={{ width: width * 0.4, transform: `scale(${s})` }} />
      <div style={{ marginTop: width * 0.06, color: colors.marine, fontSize: width * 0.05, fontWeight: 700, opacity: t }}>
        {slogan}
      </div>
      {appel ? (
        <div
          style={{
            marginTop: width * 0.05,
            backgroundColor: colors.vert,
            color: colors.blanc,
            padding: `${width * 0.025}px ${width * 0.05}px`,
            borderRadius: width * 0.03,
            fontSize: width * 0.04,
            fontWeight: 700,
            opacity: t,
          }}
        >
          {appel}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
