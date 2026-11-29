import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { getLength, getPointAtLength, getTangentAtLength } from "@remotion/paths";
import { fontFamily } from "../fonts";

// Style « carte et itinéraires » : aplats géométriques, routes, épinglettes, titres en étiquettes.
export const C = {
  marine: "#15334D",
  vert: "#3BB352",
  vertClair: "#74D353",
  bleu: "#17CBFE",
  fondVert: "#E1F5D8",
  fondBleu: "#D9F4FD",
  brume: "#E4EBF3",
  terre: "#EEF3EA",
  ilot: "#D6E8CF",
  eau: "#A6E6FA",
  route: "#FFFFFF",
  orange: "#F2994A",
  rouge: "#E05A47",
};

export const plein: React.CSSProperties = { position: "absolute", inset: 0, width: 1080, height: 1920 };

export const Son: React.FC<{ a: number; nom: string; volume?: number }> = ({ a, nom, volume = 0.8 }) => (
  <Sequence from={a} layout="none">
    <Audio src={staticFile(`sons/${nom}.wav`)} volume={volume} />
  </Sequence>
);

/** Fond uni avec grille de points (papier millimétré moderne) */
export const FondGrille: React.FC<{ couleur: string }> = ({ couleur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: couleur }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
        <defs>
          <pattern id="pts" width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${frame * 0.6})`}>
            <circle cx={2} cy={2} r={2.4} fill={C.marine} opacity={0.35} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#pts)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Titre en étiquettes : chaque ligne dans un bloc coloré qui glisse */
export const Etiquettes: React.FC<{
  lignes: string[];
  accent?: number;
  accentCouleur?: string;
  top?: number;
  debut?: number;
  taille?: number;
}> = ({ lignes, accent, accentCouleur = C.vert, top = 220, debut = 2, taille = 84 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top, left: 60, right: 40, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
      {lignes.map((l, i) => {
        const s = spring({ frame: frame - debut - i * 6, fps, config: { damping: 15, stiffness: 140 } });
        const vert = accent === i;
        return (
          <div
            key={i}
            style={{
              background: vert ? accentCouleur : C.marine,
              color: "white",
              fontFamily,
              fontWeight: 800,
              fontSize: taille,
              lineHeight: 1,
              padding: `${taille * 0.16}px ${taille * 0.28}px`,
              borderRadius: 14,
              transform: `translateX(${(1 - s) * -1000}px) rotate(${i % 2 ? 1.2 : -1.5}deg)`,
              boxShadow: "0 10px 0 rgba(21,51,77,0.15)",
              whiteSpace: "nowrap",
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

/** Épinglette de carte */
export const Epingle: React.FC<{ x: number; y: number; n: string; debut: number; fait?: boolean; label?: string; gauche?: boolean }> = ({
  x,
  y,
  n,
  debut,
  fait = false,
  label,
  gauche = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 9 } });
  const couleur = fait ? C.vert : C.marine;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={18} ry={6} fill="rgba(21,51,77,0.25)" />
      <path d="M0,0 C-10,-22 -34,-40 -34,-66 A34,34 0 1,1 34,-66 C34,-40 10,-22 0,0 Z" fill={couleur} stroke="white" strokeWidth={5} />
      <text x={0} y={-56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fait ? 36 : 30} fill="white">
        {fait ? "✓" : n}
      </text>
      {label ? (
        <g transform={`translate(${gauche && label ? -(label.length * 17 + 28) - 42 : 42} -70)`}>
          <rect x={0} y={-26} width={label.length * 17 + 28} height={44} rx={12} fill="white" stroke={C.marine} strokeWidth={3} />
          <text x={14} y={5} fontFamily={fontFamily} fontWeight={700} fontSize={26} fill={C.marine}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Plan de ville stylisé (îlots, routes, lac) */
export const Plan: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1080} height={1100} fill={C.terre} />
    <path d="M60,640 C140,560 300,600 330,700 C360,800 240,880 140,850 C40,820 0,720 60,640 Z" fill={C.eau} />
    <text x={190} y={735} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={26} fill="#3E8FB0">
      Farihy
    </text>
    {[
      [380, 80, 200, 150], [620, 60, 240, 170], [900, 90, 160, 140], [80, 120, 240, 180],
      [400, 300, 180, 160], [640, 300, 160, 200], [860, 320, 200, 160], [90, 360, 230, 150],
      [400, 520, 200, 180], [660, 560, 150, 150], [860, 540, 180, 220], [380, 760, 220, 160],
      [650, 770, 170, 170], [870, 820, 170, 180], [80, 920, 240, 150], [380, 960, 200, 120], [640, 980, 180, 110],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx={18} fill={i % 3 === 0 ? "#CFE6C6" : C.ilot} />
    ))}
    {[
      "M0,270 L1080,250", "M0,490 L1080,510", "M0,905 L1080,930", "M350,0 L370,1100", "M610,0 L600,1100", "M840,0 L860,1100",
    ].map((d, i) => (
      <path key={i} d={d} stroke={C.route} strokeWidth={i < 3 ? 34 : 28} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

/** Tournée : tracé prévu en pointillés, tracé parcouru en vert, scooter qui avance */
export const Tournee: React.FC<{ d: string; debut: number; duree: number }> = ({ d, debut, duree }) => {
  const frame = useCurrentFrame();
  const len = getLength(d);
  const p = interpolate(frame, [debut, debut + duree], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trace = interpolate(frame, [debut - 30, debut], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const l = Math.max(0.5, p * len);
  const pt = getPointAtLength(d, l) ?? { x: 0, y: 0 };
  const tg = getTangentAtLength(d, l) ?? { x: 1, y: 0 };
  const angle = (Math.atan2(tg.y, tg.x) * 180) / Math.PI;
  const flip = Math.abs(angle) > 90;
  return (
    <g>
      <path d={d} fill="none" stroke={C.marine} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={0.5} />
      <path d={d} fill="none" stroke={C.vert} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
      <g transform={`translate(${pt.x} ${pt.y})`} opacity={trace}>
        <circle r={44} fill={C.marine} stroke="white" strokeWidth={6} />
        <g transform={`scale(${flip ? -1 : 1} 1)`}>
          <circle cx={-16} cy={12} r={9} fill="none" stroke="white" strokeWidth={4} />
          <circle cx={18} cy={12} r={9} fill="none" stroke="white" strokeWidth={4} />
          <path d="M-16,12 L-4,-2 L12,-2 L18,12 M12,-2 L16,-16 L24,-16" fill="none" stroke="white" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-26} y={-20} width={16} height={14} rx={3} fill={C.vertClair} />
        </g>
      </g>
    </g>
  );
};
