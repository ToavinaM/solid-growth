import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";
import { fontFamily, fontMain } from "../fonts";

// Éléments du style « trait + aplats pastel » (inspiré des pubs animées type MCB Juice, aux couleurs SOLID)
// Pastels dérivés de la charte SOLID (docs/charte.md) : teintes claires du vert, du bleu ciel et du marine.
export const pastels = {
  lavande: "#E4EBF3", // brume (marine éclairci) — remplace le lavande
  menthe: "#E1F5D8", // vert SOLID pastel
  cyan: "#D9F4FD", // bleu ciel SOLID pastel
  mentheVive: "#B9E9A4", // tache vert clair
  cyanVif: "#A6E6FA", // tache bleu ciel
  lavandeVive: "#C5D3E3", // tache marine claire
};
export const MARINE = "#15334D";

const blobs = [
  "M120,820 C40,620 210,430 430,480 C620,520 700,380 870,450 C1030,520 1010,760 900,860 C780,970 260,980 120,820 Z",
  "M160,560 C60,420 260,300 470,360 C650,410 760,280 910,380 C1040,470 990,700 860,780 C700,880 260,760 160,560 Z",
];

export const Fond: React.FC<{ couleur: string; blob?: string; forme?: 0 | 1; top?: number }> = ({
  couleur,
  blob,
  forme = 0,
  top = 520,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 18 } });
  const r = interpolate(frame, [0, 200], [0, 4]);
  return (
    <AbsoluteFill style={{ backgroundColor: couleur }}>
      {blob ? (
        <svg viewBox="0 0 1000 1000" style={{ position: "absolute", left: 40, top, width: 1000, height: 1000 }}>
          <path d={blobs[forme]} fill={blob} transform={`translate(500 600) scale(${s}) rotate(${r}) translate(-500 -600)`} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

// Gros titre marine, ligne par ligne
export const Titre: React.FC<{
  lignes: string[];
  debut?: number;
  taille?: number;
  top?: number;
  couleur?: string;
  surligne?: number; // index de la ligne à surligner au marqueur
  marqueur?: string;
}> = ({ lignes, debut = 4, taille = 118, top = 230, couleur = MARINE, surligne, marqueur = "#A9E58F" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top, left: 70, right: 60, fontFamily, fontWeight: 800 }}>
      {lignes.map((l, i) => {
        const s = spring({ frame: frame - debut - i * 7, fps, config: { damping: 200 } });
        return (
          <div key={i} style={{ overflow: "hidden", position: "relative" }}>
            {surligne === i ? (
              <div
                style={{
                  position: "absolute",
                  left: -10,
                  bottom: taille * 0.08,
                  height: taille * 0.38,
                  width: `${interpolate(frame, [debut + 18, debut + 30], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                  maxWidth: lignes[i].length * taille * 0.66,
                  background: marqueur,
                  opacity: 0.75,
                  borderRadius: 8,
                  transform: "rotate(-1deg)",
                }}
              />
            ) : null}
            <div
              style={{
                position: "relative",
                fontSize: taille,
                lineHeight: 1.02,
                color: couleur,
                letterSpacing: -2,
                transform: `translateY(${interpolate(s, [0, 1], [taille, 0])}px)`,
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Bulle de dialogue
export const Bulle: React.FC<{ texte: string; debut: number; left: number; top: number; queue?: "gauche" | "droite"; taille?: number }> = ({
  texte,
  debut,
  left,
  top,
  queue = "gauche",
  taille = 50,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 11 } });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        transform: `scale(${s})`,
        transformOrigin: queue === "gauche" ? "10% 100%" : "90% 100%",
      }}
    >
      <div
        style={{
          background: "white",
          border: `4px solid ${MARINE}`,
          borderRadius: 34,
          padding: "16px 30px",
          fontFamily,
          fontWeight: 800,
          fontSize: taille,
          color: MARINE,
          whiteSpace: "nowrap",
        }}
      >
        {texte}
      </div>
      <svg width={70} height={50} style={{ position: "absolute", top: "100%", marginTop: -5, [queue === "gauche" ? "left" : "right"]: 40 }}>
        <path
          d={queue === "gauche" ? "M4,0 L18,46 L48,0" : "M22,0 L52,46 L66,0"}
          fill="white"
          stroke={MARINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <rect x={0} y={0} width={70} height={5} fill="white" />
      </svg>
    </div>
  );
};

// Stylo qui trace un chemin (coordonnées écran 1080 x 1920)
export const StyloTrace: React.FC<{ d: string; debut: number; duree?: number; couleur?: string; largeur?: number }> = ({
  d,
  debut,
  duree = 24,
  couleur = "#3BB352",
  largeur = 9,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [debut, debut + duree], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sortie = interpolate(frame, [debut + duree, debut + duree + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const len = getLength(d);
  const pt = getPointAtLength(d, Math.max(0.01, p * len)) ?? { x: 0, y: 0 };
  const entree = interpolate(frame, [debut - 10, debut], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <path d={d} fill="none" stroke={couleur} strokeWidth={largeur} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p ? 1 : 0} />
      <g
        transform={`translate(${pt.x + sortie * 120} ${pt.y - sortie * 160}) rotate(-35)`}
        opacity={entree * (1 - sortie)}
      >
        <path d="M0,0 L-14,-34 L-14,-330 Q0,-352 14,-330 L14,-34 Z" fill="white" stroke={MARINE} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-14,-34 L14,-34" stroke={MARINE} strokeWidth={4} />
        <path d="M0,0 L-5,-12 L5,-12 Z" fill={MARINE} />
      </g>
    </svg>
  );
};

// Traits de craie blanche (bandeau SOLID Attitude)
export const Craie: React.FC<{ traces: string[]; debut?: number }> = ({ traces, debut = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g filter="url(#trait)">
        {traces.map((d, i) => {
          const p = interpolate(frame, [debut + i * 6, debut + i * 6 + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <path key={i} d={d} fill="none" stroke="white" strokeWidth={7} strokeLinecap="round" opacity={p ? 0.85 : 0} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
          );
        })}
      </g>
    </svg>
  );
};

export const Manuscrit: React.FC<{ texte: string; left: number; top: number; debut: number; taille?: number; couleur?: string; rot?: number }> = ({
  texte,
  left,
  top,
  debut,
  taille = 70,
  couleur = "white",
  rot = -6,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [debut, debut + 25], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        fontFamily: fontMain,
        fontWeight: 700,
        fontSize: taille,
        color: couleur,
        transform: `rotate(${rot}deg)`,
        clipPath: `inset(-30% ${100 - p}% -30% 0)`,
        whiteSpace: "pre-line",
        lineHeight: 0.95,
      }}
    >
      {texte}
    </div>
  );
};
