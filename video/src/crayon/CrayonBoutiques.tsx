import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Camera, Dessin, Ecrit, Legende, Papier, PencilDefs, crayons } from "./kit";
import { cahier, epicerie, patron, poissonnerie, quincaillerie } from "./dessins";
import { Badge, EcranTableau, EcranVente, Telephone } from "./ecrans";
import { logos, slogan } from "../theme";
import { fontMain } from "../fonts";

// Vidéo 1 : « De mon cahier à SOLID » — illustration crayon, vertical 1080x1920.

const zoneDessin: React.CSSProperties = { position: "absolute", left: 40, top: 200, width: 1000, height: 1000 };

const SceneEpicerie: React.FC<{ d: number }> = ({ d }) => (
  <AbsoluteFill>
    <Papier />
    <Camera duree={d}>
      <Dessin formes={epicerie} style={zoneDessin}>
        <Ecrit x={500} y={258} t="ÉPICERIE" taille={72} couleur="#fff" debut={30} />
        <Ecrit x={93} y={865} t="RIZ" taille={34} debut={60} />
        <Ecrit x={912} y={865} t="RIZ" taille={34} debut={62} />
      </Dessin>
    </Camera>
    <Legende lignes={["Chaque matin,", "Hery ouvre son épicerie."]} debut={35} />
  </AbsoluteFill>
);

const SceneCahier: React.FC<{ d: number }> = ({ d }) => (
  <AbsoluteFill>
    <Papier />
    <Camera duree={d} a={1.08}>
      <Dessin formes={cahier} style={zoneDessin} decalage={1} trace={10}>
        <Ecrit x={150} y={240} t="Ventes 12/11" taille={44} debut={20} ancre="start" />
        <Ecrit x={150} y={340} t="Riz 25kg ... 95 000" taille={38} debut={26} ancre="start" />
        <Ecrit x={150} y={390} t="Huile ... 9 000 x2 ?" taille={38} debut={30} ancre="start" />
        <Ecrit x={150} y={440} t="Crédit Rakoto ???" taille={38} debut={34} ancre="start" />
        <Ecrit x={540} y={240} t="Stock" taille={44} debut={38} ancre="start" />
        <Ecrit x={540} y={340} t="Riz : 5 sacs ? 3 ?" taille={38} debut={42} ancre="start" />
        <Ecrit x={540} y={390} t="Sucre : ..." taille={38} debut={46} ancre="start" />
        <Ecrit x={540} y={540} t="Savon : 20" taille={38} debut={50} ancre="start" />
        <Ecrit x={760} y={460} t="?!" taille={120} couleur={crayons.rouge} debut={58} rot={12} />
      </Dessin>
    </Camera>
    <Legende lignes={["Les ventes ? Dans le cahier.", "Le stock ? De tête."]} debut={30} />
  </AbsoluteFill>
);

const ScenePoisson: React.FC<{ d: number }> = ({ d }) => (
  <AbsoluteFill>
    <Papier />
    <Camera duree={d}>
      <Dessin formes={poissonnerie} style={zoneDessin}>
        <Ecrit x={500} y={258} t="POISSONNERIE" taille={66} couleur={crayons.marine} debut={30} />
        <Ecrit x={255} y={470} t="Thon" taille={36} couleur="#fff" debut={45} />
        <Ecrit x={255} y={515} t="18 000/kg" taille={30} couleur="#fff" debut={48} />
      </Dessin>
    </Camera>
    <Legende lignes={["À la poissonnerie de Voahirana,", "chaque kilo compte aussi."]} debut={35} taille={74} />
  </AbsoluteFill>
);

const SceneVente: React.FC<{ d: number }> = ({ d }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Papier />
      <div style={{ ...zoneDessin, opacity: interpolate(frame, [0, 15], [1, 0.35], { extrapolateRight: "clamp" }) }}>
        <Dessin formes={epicerie} debut={-200} style={{ width: "100%", height: "100%" }} />
      </div>
      <Telephone debut={5} style={{ left: 310, top: 180 }}>
        <EcranVente debut={15} />
      </Telephone>
      <Legende lignes={["Avec SOLID, chaque vente", "met le stock à jour."]} debut={70} top={1360} />
    </AbsoluteFill>
  );
};

const Vignette: React.FC<{ formes: typeof epicerie; top: number; nom: string; badge: string; debut: number }> = ({
  formes,
  top,
  nom,
  badge,
  debut,
}) => (
  <div style={{ position: "absolute", left: 60, top, width: 960, height: 380 }}>
    <div style={{ position: "absolute", inset: 0, border: "5px solid #2B2B2B", borderRadius: 14, overflow: "hidden", background: "#FBF6EA" }}>
      <Dessin
        formes={formes}
        debut={debut}
        trace={10}
        decalage={1}
        viewBox="60 260 880 400"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
    <div style={{ position: "absolute", left: 20, top: -48, fontFamily: fontMain, fontWeight: 700, fontSize: 60, color: "#15334D", background: "#FBF6EA", padding: "0 12px" }}>
      {nom}
    </div>
    <Badge texte={badge} debut={debut + 40} style={{ right: -10, bottom: -30 }} />
  </div>
);

const SceneMetiers: React.FC = () => (
  <AbsoluteFill>
    <Papier />
    <Vignette formes={epicerie} top={140} nom="Épicerie" badge="Vente enregistrée ✓" debut={0} />
    <Vignette formes={poissonnerie} top={600} nom="Poissonnerie" badge="Stock à jour ✓" debut={18} />
    <Vignette formes={quincaillerie} top={1060} nom="Quincaillerie" badge="Commande notée ✓" debut={36} />
    <Legende lignes={["SOLID s'adapte à ton commerce."]} debut={70} top={1500} taille={76} />
  </AbsoluteFill>
);

const ScenePatron: React.FC<{ d: number }> = ({ d }) => (
  <AbsoluteFill>
    <Papier />
    <Camera duree={d} a={1.03}>
      <Dessin formes={patron} style={zoneDessin} />
      <Telephone debut={20} largeur={400} style={{ left: 560, top: 260 }}>
        <EcranTableau debut={30} />
      </Telephone>
    </Camera>
    <Legende lignes={["Et tu suis tes chiffres,", "même loin de la boutique."]} debut={45} />
  </AbsoluteFill>
);

const SceneFin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const souligne = interpolate(frame, [25, 45], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cadre = interpolate(frame, [45, 70], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const texteO = interpolate(frame, [60, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Papier />
      <Img src={staticFile(logos.complet)} style={{ position: "absolute", left: 340, top: 260, width: 400, transform: `scale(${s})` }} />
      <div style={{ position: "absolute", top: 940, width: "100%", textAlign: "center", fontFamily: fontMain, fontWeight: 700, fontSize: 96, color: "#15334D", opacity: s }}>
        {slogan}
      </div>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <g filter="url(#crayon)">
          <path d="M190,1075 Q540,1045 890,1072" stroke={crayons.vert} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={souligne} />
          <path d="M130,1180 h820 v300 h-820 Z" stroke="#2B2B2B" strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={cadre} />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 1215, left: 160, right: 160, textAlign: "center", fontFamily: fontMain, fontWeight: 700, color: "#15334D", opacity: texteO }}>
        <div style={{ fontSize: 70, lineHeight: 1.1 }}>On cherche nos premières boutiques pilotes.</div>
        <div style={{ fontSize: 58, color: crayons.vert, marginTop: 18 }}>Écris-nous en message privé ✎</div>
      </div>
    </AbsoluteFill>
  );
};

export const T = 12;
export const durees = [120, 115, 115, 165, 165, 135, 150];
export const dureeCrayon = durees.reduce((a, b) => a + b, 0) - T * (durees.length - 1);

export const CrayonBoutiques: React.FC = () => {
  const scenes = [
    <SceneEpicerie d={durees[0]} />,
    <SceneCahier d={durees[1]} />,
    <ScenePoisson d={durees[2]} />,
    <SceneVente d={durees[3]} />,
    <SceneMetiers />,
    <ScenePatron d={durees[5]} />,
    <SceneFin />,
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FBF6EA" }}>
      <PencilDefs />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={durees[i]}>{s}</TransitionSeries.Sequence>
            {i < scenes.length - 1 ? (
              <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
