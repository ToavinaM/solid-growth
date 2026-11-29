import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, logos } from "../theme";
import { fontFamily } from "../fonts";

const ap = (f: number, d: number) => interpolate(f, [d, d + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Barre: React.FC<{ titre: string }> = ({ titre }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "22px 22px 16px", background: colors.marine }}>
    <Img src={staticFile(logos.iconeFondSombre)} style={{ width: 40 }} />
    <div style={{ color: "white", fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>SOLID</div>
    <div style={{ marginLeft: "auto", color: colors.bleuCiel, fontSize: 21 }}>{titre}</div>
  </div>
);

/** Écran d'appel entrant + appels manqués qui s'empilent */
export const EcranAppels: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const notifs = ["Ramatoa Hanta : « Aiza ny entako? »", "Antso tsy voaray (2)", "Andriamatoa Rado : « Mbola tsy tonga ve? »", "Antso tsy voaray (5)"];
  return (
    <div style={{ height: "100%", background: "#1E2A36", fontFamily, color: "white", padding: 24, boxSizing: "border-box" }}>
      <div style={{ textAlign: "center", marginTop: 40, opacity: 0.7, fontSize: 24 }}>Antso miditra…</div>
      <div style={{ textAlign: "center", fontSize: 40, fontWeight: 800, marginTop: 10 }}>Mpanjifa</div>
      <div style={{ display: "grid", gap: 14, marginTop: 50 }}>
        {notifs.map((n, i) => (
          <div
            key={n}
            style={{
              background: "rgba(255,255,255,0.12)",
              borderRadius: 18,
              padding: "16px 18px",
              fontSize: 22,
              opacity: ap(frame, debut + 14 + i * 14),
              transform: `translateY(${(1 - ap(frame, debut + 14 + i * 14)) * -30}px)`,
              borderLeft: `6px solid ${i % 2 ? "#E05A47" : "#17CBFE"}`,
            }}
          >
            {n}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Missions du livreur, confirmation avec preuve */
export const EcranMissions: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const confirme = frame >= debut + 60;
  const preuve = spring({ frame: frame - debut - 66, fps, config: { damping: 12 } });
  const missions: [string, string, "fait" | "cours" | "attente"][] = [
    ["Analakely", "BL-0458 · entana 6", "fait"],
    ["Ivandry", "BL-0461 · entana 2", confirme ? "fait" : "cours"],
    ["Ankorondrano", "BL-0463 · entana 4", confirme ? "cours" : "attente"],
  ];
  return (
    <div style={{ height: "100%", fontFamily, color: colors.marine, background: "#F7F9F4" }}>
      <Barre titre="Ny asako" />
      <div style={{ padding: 20, display: "grid", gap: 14 }}>
        {missions.map(([lieu, bl, etat], i) => (
          <div
            key={lieu}
            style={{
              background: "white",
              borderRadius: 18,
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              border: etat === "cours" ? `3px solid ${colors.bleuCiel}` : "3px solid transparent",
              opacity: ap(frame, debut + 6 + i * 6),
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: etat === "fait" ? colors.vert : etat === "cours" ? colors.bleuCiel : "#D5DBD2",
                color: "white",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              {etat === "fait" ? "✓" : i + 1}
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 26 }}>{lieu}</div>
              <div style={{ fontSize: 20, color: "#5B6B78" }}>{bl}</div>
            </div>
          </div>
        ))}
        <div
          style={{
            marginTop: 6,
            background: confirme ? colors.vertClair : colors.vert,
            color: "white",
            fontWeight: 800,
            fontSize: 27,
            textAlign: "center",
            padding: "20px 0",
            borderRadius: 20,
            transform: `scale(${frame > debut + 54 && frame < debut + 60 ? 0.93 : 1})`,
            opacity: ap(frame, debut + 26),
          }}
        >
          {confirme ? "Voamarina ✓" : "Hamarino ny fanaterana"}
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "center",
            background: "#E9F8EE",
            border: `2px solid ${colors.vert}`,
            borderRadius: 18,
            padding: 14,
            transform: `scale(${preuve})`,
            opacity: preuve,
          }}
        >
          <div style={{ width: 86, height: 86, borderRadius: 12, background: "#CFE6C6", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 18, top: 26, width: 50, height: 40, background: "#C99A6B", borderRadius: 4 }} />
            <div style={{ position: "absolute", left: 18, top: 40, width: 50, height: 4, background: "#9A6B43" }} />
          </div>
          <div style={{ fontSize: 21 }}>
            <b>Porofon'ny fanaterana</b>
            <div style={{ color: "#5B6B78" }}>Sary · 10 ora 42</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Tableau de bord de l'agence : livreurs, progression, incident */
export const EcranEquipe: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const livreurs: [string, number, number][] = [
    ["Rado", 8, 10],
    ["Fara", 6, 9],
    ["Tiana", 9, 9],
    ["Njaka", 4, 8],
  ];
  return (
    <div style={{ background: "white", borderRadius: 30, border: `4px solid ${colors.marine}`, overflow: "hidden", fontFamily, color: colors.marine }}>
      <Barre titre="Androany · mpitatitra 4" />
      <div style={{ padding: 24, display: "grid", gap: 20 }}>
        {livreurs.map(([n, f, t], i) => {
          const p = interpolate(frame, [debut + 10 + i * 6, debut + 40 + i * 6], [0, f / t], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={n} style={{ opacity: ap(frame, debut + 4 + i * 6) }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
                <b>{n}</b>
                <span>
                  {Math.round(p * t)}/{t} tonga
                </span>
              </div>
              <div style={{ height: 18, background: "#E8EEF2", borderRadius: 9, marginTop: 8, overflow: "hidden" }}>
                <div style={{ width: `${p * 100}%`, height: "100%", background: f === t ? colors.vert : colors.bleuCiel, borderRadius: 9 }} />
              </div>
            </div>
          );
        })}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "#FFF1E3",
            border: "2px solid #F2994A",
            borderRadius: 16,
            padding: "14px 18px",
            fontSize: 24,
            opacity: ap(frame, debut + 70),
          }}
        >
          <b style={{ color: "#D9822B" }}>Olana 1</b>
          <span>Tsy teo ny mpanjifa · Njaka · nahemotra</span>
        </div>
      </div>
    </div>
  );
};

const ar = (n: number) => `${Math.round(n / 1000) * 1000}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ar";

export const EcranFinance: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const total = 1240000;
  const compte = interpolate(frame, [debut + 10, debut + 60], [0, total], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lignes: [string, string, number, boolean][] = [
    ["Rado", "Vola voaray", 420000, true],
    ["Fara", "Vola voaray", 310000, true],
    ["Tiana", "Vola voaray", 510000, true],
    ["Lasantsy", "Fandaniana", -85000, false],
  ];
  const sortie = 85000;
  const pEntree = interpolate(frame, [debut + 20, debut + 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ background: "white", borderRadius: 30, border: `4px solid ${colors.marine}`, overflow: "hidden", fontFamily, color: colors.marine }}>
      <Barre titre="Vola · androany" />
      <div style={{ padding: 26, display: "grid", gap: 18 }}>
        <div style={{ opacity: ap(frame, debut + 4) }}>
          <div style={{ fontSize: 24, opacity: 0.7 }}>Vola niditra androany</div>
          <div style={{ fontSize: 64, fontWeight: 800, color: colors.vert }}>{ar(compte)}</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", height: 34, opacity: ap(frame, debut + 14) }}>
          <div style={{ flex: total, height: 26, background: colors.vert, borderRadius: 8, transform: `scaleX(${pEntree})`, transformOrigin: "left" }} />
          <div style={{ flex: sortie * 3, height: 26, background: "#F2994A", borderRadius: 8, transform: `scaleX(${pEntree})`, transformOrigin: "left" }} />
        </div>
        {lignes.map(([n, t, m, ok], i) => (
          <div
            key={n}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 27,
              padding: "12px 16px",
              borderRadius: 14,
              background: ok ? "#EEF8E9" : "#FFF1E3",
              opacity: ap(frame, debut + 30 + i * 8),
              transform: `translateX(${(1 - ap(frame, debut + 30 + i * 8)) * 40}px)`,
            }}
          >
            <span>
              <b>{n}</b> <span style={{ fontSize: 22, opacity: 0.7 }}>· {t}</span>
            </span>
            <b style={{ color: ok ? colors.vert : "#D9822B" }}>
              {m > 0 ? "+" : "−"} {ar(Math.abs(m))}
            </b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, borderTop: `3px dashed #C5D3E3`, paddingTop: 16, opacity: ap(frame, debut + 70) }}>
          <b>Tavela</b>
          <b>{ar(total - sortie)}</b>
        </div>
      </div>
    </div>
  );
};
