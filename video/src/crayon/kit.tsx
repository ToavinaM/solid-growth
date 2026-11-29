import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { fontMain } from "../fonts";

// Palette crayons de couleur (les couleurs de marque + couleurs de décor)
export const crayons = {
  vert: "#3BB352",
  vertClair: "#74D353",
  bleuCiel: "#17CBFE",
  bleuPale: "#BFE6F2",
  marine: "#15334D",
  creme: "#F1DDB0",
  brun: "#9A6B43",
  ocre: "#E0A458",
  rouge: "#E05A47",
  jaune: "#F2C94C",
  rose: "#E89AB0",
  peau: "#8D5A3B",
  gris: "#AEB6BD",
  sable: "#D9C29A",
  blanc: "#FFFFFF",
} as const;
export type Crayon = keyof typeof crayons;

export const TRAIT = "#2B2B2B"; // mine graphite

// ---------- Formes (chemins SVG) ----------
export const R = (x: number, y: number, w: number, h: number) => `M${x},${y} h${w} v${h} h${-w} Z`;
export const C = (cx: number, cy: number, r: number) =>
  `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;
export const E = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0`;
export const L = (x1: number, y1: number, x2: number, y2: number) => `M${x1},${y1} L${x2},${y2}`;

export type Forme = { d: string; fill?: Crayon; w?: number; stroke?: string; t?: string };

// ---------- Définitions partagées : filtres et hachures ----------
// À monter une seule fois par composition.
export const PencilDefs: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 4) % 7; // « boil » : le trait vibre comme un dessin animé à la main
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id="crayon" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={6} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="trait" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="papier">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={3} seed={3} />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0.09 0" />
        </filter>
        {(Object.keys(crayons) as Crayon[]).map((k) => (
          <pattern
            key={k}
            id={`h-${k}`}
            width={9}
            height={9}
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${k.length % 2 ? 35 : -40})`}
          >
            <rect width={9} height={9} fill={crayons[k]} opacity={0.28} />
            <line x1={2} y1={0} x2={2} y2={9} stroke={crayons[k]} strokeWidth={5} opacity={0.85} />
          </pattern>
        ))}
      </defs>
    </svg>
  );
};

export const Papier: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#FBF6EA" }}>
    <svg width="100%" height="100%">
      <rect width="100%" height="100%" filter="url(#papier)" />
    </svg>
  </AbsoluteFill>
);

// ---------- Dessin tracé au crayon ----------
// Chaque forme est tracée trait par trait, puis coloriée en hachures.
export const Dessin: React.FC<{
  formes: Forme[];
  debut?: number;
  trace?: number; // images pour tracer une forme
  decalage?: number; // images entre deux formes
  children?: React.ReactNode; // textes SVG, etc.
  viewBox?: string;
  style?: React.CSSProperties;
  preserveAspectRatio?: string;
  mode?: "hachure" | "aplat"; // crayon de couleur, ou trait fin + aplats doux (style MCB)
}> = ({ formes, debut = 0, trace = 14, decalage = 2, children, viewBox = "0 0 1000 1000", style, preserveAspectRatio, mode = "hachure" }) => {
  const aplat = mode === "aplat";
  const frame = useCurrentFrame();
  return (
    <svg viewBox={viewBox} style={style} preserveAspectRatio={preserveAspectRatio}>
      <g filter={aplat ? "url(#trait)" : "url(#crayon)"}>
        {formes.map((f, i) => {
          const s = debut + i * decalage;
          const p = interpolate(frame, [s, s + trace], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.quad),
          });
          const fillO = interpolate(frame, [s + trace * 0.6, s + trace + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <g key={i} transform={f.t}>
              {aplat && f.fill ? <path d={f.d} fill="#fff" opacity={fillO} /> : null}
              {f.fill ? (
                <path
                  d={f.d}
                  fill={aplat ? crayons[f.fill] : `url(#h-${f.fill})`}
                  opacity={aplat ? fillO * (f.fill === "blanc" || f.fill === "marine" ? 1 : 0.55) : fillO}
                />
              ) : null}
              {f.w === 0 ? null : <path
                d={f.d}
                fill="none"
                stroke={f.stroke ?? (aplat ? "#1F2F4A" : TRAIT)}
                strokeWidth={f.w ?? (aplat ? 3.5 : 4)}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - p}
                opacity={p === 0 ? 0 : 0.9}
              />}
            </g>
          );
        })}
        {children}
      </g>
    </svg>
  );
};

// Texte manuscrit dans un dessin (enseignes, prix, notes)
export const Ecrit: React.FC<{
  x: number;
  y: number;
  t: string;
  taille?: number;
  couleur?: string;
  debut: number;
  ancre?: "start" | "middle" | "end";
  rot?: number;
}> = ({ x, y, t, taille = 48, couleur = TRAIT, debut, ancre = "middle", rot = 0 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [debut, debut + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <text
      x={x}
      y={y}
      fontFamily={fontMain}
      fontWeight={700}
      fontSize={taille}
      fill={couleur}
      textAnchor={ancre}
      opacity={o}
      transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
    >
      {t}
    </text>
  );
};

// ---------- Légende manuscrite, écrite de gauche à droite ----------
export const Legende: React.FC<{ lignes: string[]; debut?: number; top?: number; taille?: number }> = ({
  lignes,
  debut = 20,
  top = 1250,
  taille = 82,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, fontFamily: fontMain, fontWeight: 700 }}>
      {lignes.map((l, i) => {
        const s = debut + i * 22;
        const p = interpolate(frame, [s, s + 22], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div
            key={i}
            style={{
              fontSize: taille,
              lineHeight: 1.12,
              color: "#15334D",
              clipPath: `inset(-20% ${100 - p}% -20% 0)`,
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

// Léger mouvement de caméra (zoom lent)
export const Camera: React.FC<{ duree: number; de?: number; a?: number; children: React.ReactNode }> = ({
  duree,
  de = 1,
  a = 1.05,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, duree], [de, a]);
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
