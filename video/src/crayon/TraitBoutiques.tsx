import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { Dessin, Ecrit, Forme, PencilDefs, crayons } from "./kit";
import { cahier, epicerie, poissonnerie, quincaillerie } from "./dessins";
import { personnage } from "./personnage";
import { Badge, EcranTableau, EcranVente, Telephone } from "./ecrans";
import { Bulle, Craie, Fond, MARINE, Manuscrit, StyloTrace, Titre, pastels } from "./style-trait";
import { logos, slogan } from "../theme";
import { fontFamily } from "../fonts";

// Vidéo 1 : « Ton cahier déborde ? » — trait fin + aplats pastel, vertical 1080x1920.
// Style inspiré des pubs animées d'apps (références dans references/mcb-juice), aux couleurs SOLID.

const plein: React.CSSProperties = { position: "absolute", inset: 0, width: 1080, height: 1920 };
const VB = "0 0 1080 1920";
const deplace = (f: Forme[], t: string): Forme[] => f.map((x) => ({ ...x, t: x.t ? `${t} ${x.t}` : t }));

const SceneCahier: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.lavande} blob={pastels.mentheVive} />
    <Titre lignes={["TON CAHIER", "DÉBORDE ?"]} />
    <Dessin
      mode="aplat"
      viewBox={VB}
      style={plein}
      debut={8}
      decalage={1}
      trace={10}
      formes={[...deplace(cahier, "translate(470 880) scale(0.58)"), ...personnage(290, 1580, "hanches", 1.25)]}
    >
      <Ecrit x={560} y={1050} t="Riz : 5 ? 3 ?" taille={30} debut={40} ancre="start" />
      <Ecrit x={560} y={1100} t="Crédit Rakoto ???" taille={30} debut={46} ancre="start" />
      <Ecrit x={830} y={1180} t="?!" taille={110} couleur={crayons.rouge} debut={55} rot={12} />
    </Dessin>
    <Bulle texte="Il reste combien de riz ?!" debut={50} left={90} top={600} taille={46} />
  </AbsoluteFill>
);

const ScenePoisson: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.menthe} blob={pastels.cyanVif} forme={1} />
    <Titre lignes={["CHAQUE KILO", "COMPTE."]} />
    <Dessin mode="aplat" viewBox={VB} style={plein} debut={6} decalage={1} trace={10} formes={deplace(poissonnerie, "translate(40 640)")}>
      <Ecrit x={295} y={1110} t="Thon" taille={34} couleur="#fff" debut={40} />
      <Ecrit x={295} y={1152} t="18 000/kg" taille={28} couleur="#fff" debut={43} />
      <Ecrit x={540} y={898} t="POISSONNERIE" taille={62} couleur={MARINE} debut={30} />
    </Dessin>
    <Bulle texte="Hier, j'ai vendu combien ?" debut={48} left={330} top={980} queue="droite" taille={44} />
  </AbsoluteFill>
);

const SceneVente: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.cyan} blob={pastels.lavandeVive} />
    <Titre lignes={["UNE VENTE.", "LE STOCK SUIT."]} />
    <Dessin mode="aplat" viewBox={VB} style={plein} debut={4} decalage={1} trace={10} formes={personnage(215, 1590, "pointe", 1.15)} />
    <Telephone trait debut={10} largeur={470} style={{ left: 520, top: 560 }}>
      <EcranVente debut={22} />
    </Telephone>
    <StyloTrace d="M720,1170 C1010,1160 1010,1300 735,1305 C470,1310 470,1170 700,1167" debut={100} duree={26} />
  </AbsoluteFill>
);

const Vignette: React.FC<{ formes: Forme[]; top: number; nom: string; badge: string; debut: number }> = ({ formes, top, nom, badge, debut }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 16 } });
  return (
    <div style={{ position: "absolute", left: 70, top, width: 940, height: 330, transform: `translateX(${interpolate(s, [0, 1], [1100, 0])}px)` }}>
      <div style={{ position: "absolute", inset: 0, border: `4px solid ${MARINE}`, borderRadius: 30, overflow: "hidden", background: "white" }}>
        <Dessin mode="aplat" formes={formes} debut={debut + 4} trace={9} decalage={1} viewBox="60 330 880 420" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "absolute", left: 26, top: -30, background: MARINE, color: "white", fontFamily, fontWeight: 800, fontSize: 36, padding: "8px 24px", borderRadius: 99 }}>
        {nom}
      </div>
      <Badge texte={badge} debut={debut + 36} style={{ right: -14, bottom: -26 }} />
    </div>
  );
};

const SceneMetiers: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.lavande} />
    <Titre lignes={["SOLID S'ADAPTE", "À TON COMMERCE."]} taille={96} />
    <Vignette formes={epicerie} top={540} nom="Épicerie" badge="Vente enregistrée ✓" debut={6} />
    <Vignette formes={poissonnerie} top={920} nom="Poissonnerie" badge="Stock à jour ✓" debut={22} />
    <Vignette formes={quincaillerie} top={1300} nom="Quincaillerie" badge="Commande notée ✓" debut={38} />
  </AbsoluteFill>
);

const SceneChiffres: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.menthe} blob={pastels.cyanVif} forme={1} />
    <Titre lignes={["TES CHIFFRES,", "PARTOUT."]} />
    <Dessin mode="aplat" viewBox={VB} style={plein} debut={4} decalage={1} trace={10} formes={personnage(250, 1590, "salue", 1.15)} />
    <Telephone trait debut={12} largeur={440} style={{ left: 560, top: 600 }}>
      <EcranTableau debut={24} />
    </Telephone>
    <Bulle texte="Trop facile !" debut={60} left={70} top={560} taille={52} />
  </AbsoluteFill>
);

const SceneFin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6, fps, config: { damping: 13 } });
  const t = spring({ frame: frame - 30, fps, config: { damping: 200 } });
  const cta = spring({ frame: frame - 55, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <Fond couleur={pastels.lavande} />
      <Craie
        debut={0}
        traces={[
          "M-20,330 C160,250 260,420 420,320 C560,230 520,150 440,190",
          "M760,240 q60,-50 120,0 q60,50 120,0",
          "M60,1580 C200,1500 330,1650 470,1560 C600,1480 700,1640 860,1560",
          "M880,1420 l40,-60 M920,1440 l60,-30 M930,1490 l70,0",
          "M120,1250 c-40,-60 40,-110 80,-60 c30,40 -20,90 -60,60",
        ]}
      />
      <Img src={staticFile(logos.complet)} style={{ position: "absolute", left: 360, top: 330, width: 360, transform: `scale(${s})` }} />
      <div style={{ position: "absolute", top: 930, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 76, color: MARINE, opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}>
        {slogan}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1090,
          left: 110,
          right: 110,
          background: crayons.vert,
          borderRadius: 40,
          padding: "34px 40px",
          textAlign: "center",
          fontFamily,
          color: "white",
          transform: `scale(${cta})`,
        }}
      >
        <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1 }}>On cherche nos premières boutiques pilotes</div>
        <div style={{ fontSize: 40, marginTop: 14 }}>Écris-nous en message privé</div>
      </div>
      <Manuscrit texte={"Avançons\nensemble"} left={640} top={1400} debut={75} taille={80} />
    </AbsoluteFill>
  );
};

export const dureesTrait = [115, 110, 165, 160, 130, 150];
const TR = 14;
export const dureeTrait = dureesTrait.reduce((a, b) => a + b, 0) - TR * (dureesTrait.length - 1);

export const TraitBoutiques: React.FC = () => {
  const scenes = [<SceneCahier />, <ScenePoisson />, <SceneVente />, <SceneMetiers />, <SceneChiffres />, <SceneFin />];
  return (
    <AbsoluteFill style={{ backgroundColor: pastels.lavande }}>
      <PencilDefs />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={dureesTrait[i]}>{s}</TransitionSeries.Sequence>
            {i < scenes.length - 1 ? (
              <TransitionSeries.Transition
                presentation={i === scenes.length - 2 ? fade() : slide({ direction: "from-right" })}
                timing={i === scenes.length - 2 ? linearTiming({ durationInFrames: TR }) : springTiming({ config: { damping: 200 }, durationInFrames: TR })}
              />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
