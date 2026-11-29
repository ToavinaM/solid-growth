import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../theme";
import { fontFamily } from "../fonts";

export type TextSceneProps = {
  titre: string;
  sousTitre?: string;
  variante: "clair" | "accent" | "sombre";
};

const palettes = {
  clair: { bg: colors.fond, fg: colors.marine, sub: colors.vert },
  accent: { bg: colors.vert, fg: colors.blanc, sub: colors.blanc },
  sombre: { bg: colors.marine, fg: colors.blanc, sub: colors.bleuCiel },
};

export const TextScene: React.FC<TextSceneProps> = ({ titre, sousTitre, variante }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const p = palettes[variante];
  const entree = spring({ frame, fps, config: { damping: 200 } });
  const sub = spring({ frame: frame - 12, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: p.bg,
        justifyContent: "center",
        padding: width * 0.08,
        fontFamily,
      }}
    >
      <div
        style={{
          color: p.fg,
          fontSize: width * 0.085,
          fontWeight: 800,
          lineHeight: 1.15,
          whiteSpace: "pre-line",
          opacity: entree,
          transform: `translateY(${interpolate(entree, [0, 1], [60, 0])}px)`,
        }}
      >
        {titre}
      </div>
      {sousTitre ? (
        <div
          style={{
            marginTop: width * 0.05,
            color: p.sub,
            fontSize: width * 0.042,
            fontWeight: 400,
            whiteSpace: "pre-line",
            opacity: sub,
          }}
        >
          {sousTitre}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
