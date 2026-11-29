import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Dessin, Forme } from "./kit";
import { personnage, Pose } from "./personnage";
import { fontFamily } from "../fonts";
import { MARINE } from "./style-trait";

// Animations « pro » : vie du personnage, étincelles, lignes de vitesse, logo animé, badge store.

const plein: React.CSSProperties = { position: "absolute", inset: 0, width: 1080, height: 1920 };

/** Personnage vivant : respiration, léger balancement, petit saut d'entrée. Pieds en (x, y) écran. */
export const Perso: React.FC<{ x: number; y: number; pose: Pose; echelle?: number; debut?: number; miroir?: boolean }> = ({
  x,
  y,
  pose,
  echelle = 1.15,
  debut = 4,
  miroir = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const saut = spring({ frame: frame - debut, fps, config: { damping: 9, stiffness: 120 } });
  const respire = Math.sin(frame / 9) * 0.012;
  const balance = Math.sin(frame / 17) * 1.4;
  return (
    <div
      style={{
        ...plein,
        transformOrigin: `${x}px ${y}px`,
        transform: `translateY(${(1 - saut) * 60}px) rotate(${balance}deg) scale(${1 - respire / 2}, ${1 + respire})`,
      }}
    >
      <Dessin mode="aplat" viewBox="0 0 1080 1920" style={plein} debut={debut} decalage={1} trace={9} formes={personnage(x, y, pose, echelle, miroir)} />
    </div>
  );
};

/** Éclat d'étincelles (succès) */
export const Etincelles: React.FC<{ x: number; y: number; debut: number; couleur?: string; rayon?: number }> = ({
  x,
  y,
  debut,
  couleur = "#3BB352",
  rayon = 90,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [debut, debut + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0 || p >= 1) return null;
  return (
    <svg viewBox="0 0 1080 1920" style={plein}>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const r1 = rayon * (0.4 + p * 0.6);
        const r2 = rayon * (0.4 + p * 1.1);
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * r1}
            y1={y + Math.sin(a) * r1}
            x2={x + Math.cos(a) * r2}
            y2={y + Math.sin(a) * r2}
            stroke={i % 2 ? couleur : "#17CBFE"}
            strokeWidth={8 * (1 - p) + 2}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

/** Lignes de vitesse derrière un objet en mouvement */
export const Vitesse: React.FC<{ x: number; y: number; debut: number; fin: number }> = ({ x, y, debut, fin }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [debut, debut + 4, fin - 6, fin], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg viewBox="0 0 1080 1920" style={{ ...plein, opacity: o }}>
      {[0, 40, 80].map((dy, i) => {
        const l = 120 + ((frame * 23 + i * 50) % 90);
        return <line key={i} x1={x - l} y1={y + dy} x2={x} y2={y + dy} stroke={MARINE} strokeWidth={5} strokeLinecap="round" strokeDasharray="30 18" />;
      })}
    </svg>
  );
};

// Géométrie du symbole SOLID (assets/logos/icone.svg)
const FACE_CLAIRE = "M422,438 L652,272 L784,350 L580,487 L572,574 L422,472 Z";
const FACE_SOMBRE = "M422,474 L572,574 L572,708 L560,713 L432,633 L422,608 Z";

/** Logo SOLID animé : les deux moitiés du symbole s'emboîtent, puis le nom se dévoile. */
export const LogoAnime: React.FC<{ debut?: number; largeur?: number; left: number; top: number; fondSombre?: boolean }> = ({
  debut = 0,
  largeur = 380,
  left,
  top,
  fondSombre = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: frame - debut, fps, config: { damping: 14, stiffness: 90 } });
  const b = spring({ frame: frame - debut - 5, fps, config: { damping: 14, stiffness: 90 } });
  const rot = interpolate(a, [0, 1], [-25, 0]);
  const nom = interpolate(frame, [debut + 18, debut + 34], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const marine = fondSombre ? "#FFFFFF" : "#15334D";
  const h = (largeur * 690) / 520;
  return (
    <div style={{ position: "absolute", left, top, width: largeur }}>
      <svg viewBox="395 240 520 690" width={largeur} height={h} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
        <g strokeLinejoin="round" strokeWidth={16}>
          <g transform={`translate(${(1 - a) * -260} ${(1 - a) * -200})`} opacity={Math.min(1, a * 1.5)}>
            <path d={FACE_CLAIRE} fill="#74D353" stroke="#74D353" />
            <path d={FACE_SOMBRE} fill="#3BB352" stroke="#3BB352" />
          </g>
          <g transform={`translate(${(1 - b) * 260} ${(1 - b) * 200}) rotate(180 648 588)`} opacity={Math.min(1, b * 1.5)}>
            <path d={FACE_CLAIRE} fill={marine} stroke={marine} />
            <path d={FACE_SOMBRE} fill="#17CBFE" stroke="#17CBFE" />
          </g>
        </g>
      </svg>
      <Img
        src={staticFile(fondSombre ? "logos/solid-texte-blanc.png" : "logos/solid-texte.png")}
        style={{ width: largeur * 1.1, marginLeft: -largeur * 0.05, marginTop: largeur * 0.18, clipPath: `inset(0 ${100 - nom}% 0 0)` }}
      />
    </div>
  );
};

/** Badge « Bientôt sur Google Play » (badge générique : remplacer par le badge officiel Google une fois l'app publiée) */
export const BadgeStore: React.FC<{ debut: number; top: number; texteHaut?: string }> = ({ debut, top, texteHaut = "BIENTÔT SUR" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 22,
          background: "#111",
          color: "white",
          borderRadius: 26,
          padding: "18px 40px 18px 30px",
          border: "3px solid #444",
          fontFamily,
          transform: `scale(${s})`,
        }}
      >
        <svg width={64} height={64} viewBox="0 0 64 64">
          <rect x={14} y={4} width={36} height={56} rx={8} fill="none" stroke="white" strokeWidth={4} />
          <path d="M32,18 v20 M23,30 l9,9 l9,-9" fill="none" stroke="#74D353" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={26} y1={51} x2={38} y2={51} stroke="white" strokeWidth={4} strokeLinecap="round" />
        </svg>
        <div>
          <div style={{ fontSize: 24, letterSpacing: 1.5, opacity: 0.85 }}>{texteHaut}</div>
          <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>Google Play</div>
        </div>
      </div>
    </div>
  );
};

export type { Forme };
