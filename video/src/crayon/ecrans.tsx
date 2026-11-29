import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, logos } from "../theme";
import { fontFamily } from "../fonts";

// Écrans SOLID (maquettes d'illustration, données fictives)

const Barre: React.FC<{ titre: string }> = ({ titre }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "26px 26px 18px", background: colors.marine }}>
    <Img src={staticFile(logos.iconeFondSombre)} style={{ width: 44 }} />
    <div style={{ color: "white", fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>SOLID</div>
    <div style={{ marginLeft: "auto", color: colors.bleuCiel, fontSize: 22 }}>{titre}</div>
  </div>
);

const apparition = (frame: number, debut: number) =>
  interpolate(frame, [debut, debut + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const Telephone: React.FC<{
  largeur?: number;
  debut?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  trait?: boolean; // contour fin dessiné (style MCB) au lieu d'un boîtier noir
}> = ({ largeur = 460, debut = 0, children, style, trait = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 16 } });
  return (
    <div
      style={{
        position: "absolute",
        width: largeur,
        height: largeur * 2,
        borderRadius: largeur * 0.1,
        border: trait ? "5px solid #1F2F4A" : `${largeur * 0.03}px solid #1E1E1E`,
        padding: trait ? `${largeur * 0.1}px ${largeur * 0.03}px` : 0,
        background: trait ? "#FFFFFF" : "#F7F9F4",
        overflow: "hidden",
        boxShadow: trait ? "0 30px 40px -30px rgba(31,47,74,0.35)" : "8px 14px 0 rgba(43,43,43,0.18)",
        boxSizing: "border-box",
        fontFamily,
        transform: `translateY(${interpolate(s, [0, 1], [500, 0])}px) rotate(${interpolate(s, [0, 1], [8, -3])}deg)`,
        opacity: s > 0.01 ? 1 : 0,
        ...style,
      }}
    >
      {trait ? (
        <div
          style={{
            position: "absolute",
            top: largeur * 0.035,
            left: "50%",
            width: largeur * 0.22,
            height: largeur * 0.045,
            marginLeft: -largeur * 0.11,
            border: "4px solid #1F2F4A",
            borderRadius: 99,
          }}
        />
      ) : null}
      <div style={{ height: "100%", overflow: "hidden", borderRadius: trait ? 12 : 0, background: "#F7F9F4" }}>{children}</div>
    </div>
  );
};

const lignesVente = [
  ["Riz 25 kg × 1", "95 000 Ar"],
  ["Huile 1 L × 2", "18 000 Ar"],
  ["Savon × 3", "4 500 Ar"],
];

export const EcranVente: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const valide = frame > debut + 62;
  return (
    <div style={{ height: "100%", position: "relative" }}>
      <Barre titre="Nouvelle vente" />
      <div style={{ padding: 26 }}>
        {lignesVente.map(([a, b], i) => (
          <div
            key={a}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 26,
              color: colors.marine,
              padding: "18px 0",
              borderBottom: "2px solid #E3E8E0",
              opacity: apparition(frame, debut + 14 + i * 10),
            }}
          >
            <span>{a}</span>
            <b>{b}</b>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 32,
            fontWeight: 800,
            color: colors.marine,
            marginTop: 24,
            opacity: apparition(frame, debut + 46),
          }}
        >
          <span>Total</span>
          <span>117 500 Ar</span>
        </div>
        <div
          style={{
            marginTop: 40,
            background: valide ? colors.vertClair : colors.vert,
            color: "white",
            fontWeight: 800,
            fontSize: 30,
            textAlign: "center",
            padding: "22px 0",
            borderRadius: 22,
            transform: `scale(${frame > debut + 58 && frame < debut + 64 ? 0.94 : 1})`,
            opacity: apparition(frame, debut + 50),
          }}
        >
          {valide ? "Vente enregistrée ✓" : "Valider la vente"}
        </div>
        <div
          style={{
            marginTop: 30,
            background: "#FFF6DD",
            border: `2px solid ${colors.vert}`,
            borderRadius: 18,
            padding: 20,
            fontSize: 24,
            color: colors.marine,
            opacity: apparition(frame, debut + 70),
          }}
        >
          <b>Stock mis à jour</b>
          <div style={{ marginTop: 8 }}>Riz 25 kg : il reste 3 sacs</div>
        </div>
      </div>
    </div>
  );
};

export const EcranTableau: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const barres = [0.45, 0.6, 0.5, 0.75, 0.68, 0.9, 1];
  const carte = (t: string, v: string, c: string, i: number) => (
    <div
      style={{
        background: "white",
        borderRadius: 18,
        padding: "16px 18px",
        boxShadow: "0 2px 0 #E3E8E0",
        opacity: apparition(frame, debut + 10 + i * 8),
      }}
    >
      <div style={{ fontSize: 20, color: "#5B6B78" }}>{t}</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: c }}>{v}</div>
    </div>
  );
  return (
    <div style={{ height: "100%" }}>
      <Barre titre="Aujourd'hui" />
      <div style={{ padding: 22, display: "grid", gap: 14 }}>
        {carte("Ventes du jour", "1 245 000 Ar", colors.marine, 0)}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {carte("Ventes", "38", colors.vert, 1)}
          {carte("Stock bas", "4 produits", "#D9822B", 2)}
        </div>
        <div style={{ background: "white", borderRadius: 18, padding: 18, height: 230, display: "flex", alignItems: "flex-end", gap: 14 }}>
          {barres.map((h, i) => {
            const p = interpolate(frame, [debut + 30 + i * 4, debut + 45 + i * 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return <div key={i} style={{ flex: 1, height: `${h * p * 100}%`, background: i === 6 ? colors.vert : colors.bleuCiel, borderRadius: 8 }} />;
          })}
        </div>
        {[
          ["Épicerie Analakely", colors.vert],
          ["Dépôt Ambohipo", colors.vert],
        ].map(([n, c], i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: colors.marine, opacity: apparition(frame, debut + 60 + i * 8) }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
            {n}
          </div>
        ))}
      </div>
    </div>
  );
};

// Petite carte de confirmation, posée sur une vignette
export const Badge: React.FC<{ texte: string; debut: number; style?: React.CSSProperties }> = ({ texte, debut, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 12 } });
  return (
    <div
      style={{
        position: "absolute",
        background: "white",
        border: `4px solid ${colors.marine}`,
        borderRadius: 22,
        padding: "14px 22px",
        fontFamily,
        fontWeight: 800,
        fontSize: 30,
        color: colors.marine,
        display: "flex",
        alignItems: "center",
        gap: 12,
        transform: `scale(${s}) rotate(-3deg)`,
        boxShadow: "6px 8px 0 rgba(43,43,43,0.18)",
        ...style,
      }}
    >
      <Img src={staticFile(logos.icone)} style={{ width: 38 }} />
      {texte}
    </div>
  );
};

export const EcranLivraison: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const etapes = ["Préparée", "En route", "Livrée"];
  const etat = frame < debut + 25 ? 0 : frame < debut + 50 ? 1 : 2;
  return (
    <div style={{ height: "100%" }}>
      <Barre titre="Livraisons" />
      <div style={{ padding: 24, fontSize: 24, color: colors.marine }}>
        <div style={{ fontWeight: 800, fontSize: 30 }}>Mission n° 12</div>
        <div style={{ marginTop: 6, color: "#5B6B78" }}>Épicerie Rasoa, Analakely</div>
        <div style={{ marginTop: 6, color: "#5B6B78" }}>BL-0458 · 6 cartons</div>
        <div style={{ marginTop: 30, display: "grid", gap: 18 }}>
          {etapes.map((e, i) => (
            <div key={e} style={{ display: "flex", alignItems: "center", gap: 16, opacity: i <= etat ? 1 : 0.35 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  background: i <= etat ? colors.vert : "#D5DBD2",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                {i <= etat ? "✓" : i + 1}
              </div>
              <span style={{ fontWeight: i === etat ? 800 : 400 }}>{e}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 34,
            background: "#E9F8EE",
            border: `2px solid ${colors.vert}`,
            borderRadius: 18,
            padding: 20,
            opacity: apparition(frame, debut + 58),
          }}
        >
          <b>Preuve de livraison enregistrée</b>
          <div style={{ marginTop: 6, color: "#5B6B78" }}>Reçue par le client à 10 h 42</div>
        </div>
      </div>
    </div>
  );
};

// Discussion client (messagerie générique, sans marque) pour la vente en ligne
export const EcranChat: React.FC<{ debut: number }> = ({ debut }) => {
  const frame = useCurrentFrame();
  const msgs: { de: "client" | "moi"; t: string; a: number }[] = [
    { de: "client", t: "Bonjour ! Vous avez du riz 25 kg ?", a: 8 },
    { de: "moi", t: "Oui, 95 000 Ar le sac.", a: 30 },
    { de: "client", t: "Je prends 2 sacs, livrés à Ivandry stp", a: 52 },
  ];
  const ecrit = frame > debut + 40 && frame < debut + 52;
  return (
    <div style={{ height: "100%", background: "#EEF3F7" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "22px 22px", background: "white", borderBottom: "2px solid #DDE5EC" }}>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: "#F2C94C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 24, color: colors.marine }}>H</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 26, color: colors.marine }}>Mme Hanta</div>
          <div style={{ fontSize: 18, color: colors.vert }}>en ligne</div>
        </div>
      </div>
      <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14, fontSize: 24 }}>
        {msgs.map((m) => (
          <div
            key={m.t}
            style={{
              alignSelf: m.de === "client" ? "flex-start" : "flex-end",
              maxWidth: "82%",
              background: m.de === "client" ? "white" : "#D4F5C9",
              color: colors.marine,
              padding: "14px 18px",
              borderRadius: 22,
              borderBottomLeftRadius: m.de === "client" ? 6 : 22,
              borderBottomRightRadius: m.de === "client" ? 22 : 6,
              opacity: apparition(frame, debut + m.a),
              transform: `translateY(${(1 - apparition(frame, debut + m.a)) * 20}px)`,
            }}
          >
            {m.t}
          </div>
        ))}
        {ecrit ? (
          <div style={{ alignSelf: "flex-start", background: "white", padding: "12px 18px", borderRadius: 22, fontSize: 30, letterSpacing: 4, color: "#9AA7B2" }}>
            {".".repeat(1 + (Math.floor(frame / 5) % 3))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// Carte « commande SOLID » créée depuis la discussion
export const CarteCommande: React.FC<{ debut: number; style?: React.CSSProperties }> = ({ debut, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 13 } });
  const ligne = (a: string, b: string, i: number) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, padding: "10px 0", borderBottom: "2px solid #EEF1EC", opacity: apparition(frame, debut + 10 + i * 6) }}>
      <span style={{ color: "#5B6B78" }}>{a}</span>
      <b>{b}</b>
    </div>
  );
  const puce = (t: string, a: number, bg: string) => (
    <div style={{ background: bg, color: "white", fontWeight: 800, fontSize: 24, padding: "10px 18px", borderRadius: 99, transform: `scale(${spring({ frame: frame - debut - a, fps, config: { damping: 10 } })})` }}>{t}</div>
  );
  return (
    <div
      style={{
        position: "absolute",
        width: 470,
        background: "white",
        borderRadius: 30,
        border: "4px solid #15334D",
        overflow: "hidden",
        fontFamily,
        color: colors.marine,
        boxShadow: "0 30px 40px -30px rgba(31,47,74,0.4)",
        transform: `translateY(${(1 - s) * 200}px) scale(${0.7 + s * 0.3}) rotate(${(1 - s) * 6}deg)`,
        opacity: Math.min(1, s * 2),
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 22px", background: colors.marine }}>
        <Img src={staticFile(logos.iconeFondSombre)} style={{ width: 38 }} />
        <div style={{ color: "white", fontWeight: 800, fontSize: 28 }}>Commande n° 37</div>
        <div style={{ marginLeft: "auto", color: colors.bleuCiel, fontSize: 20 }}>en ligne</div>
      </div>
      <div style={{ padding: "12px 22px 22px" }}>
        {ligne("Riz 25 kg × 2", "190 000 Ar", 0)}
        {ligne("Client", "Mme Hanta", 1)}
        {ligne("Livraison", "Ivandry", 2)}
        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {puce("Stock réservé ✓", 34, colors.vert)}
          {puce("À livrer", 44, "#17A9D6")}
        </div>
      </div>
    </div>
  );
};
