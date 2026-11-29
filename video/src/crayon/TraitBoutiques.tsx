import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { Dessin, Ecrit, Forme, PencilDefs, crayons } from "./kit";
import { cahier, epicerie, moto, poissonnerie, quincaillerie } from "./dessins";
import { Badge, CarteCommande, EcranChat, EcranLivraison, EcranTableau, EcranVente, Telephone } from "./ecrans";
import { Bulle, Craie, Fond, MARINE, Manuscrit, StyloTrace, Titre, pastels } from "./style-trait";
import { BadgeStore, Etincelles, LogoAnime, Perso, Vitesse } from "./anim-pro";
import { slogan } from "../theme";
import { fontFamily } from "../fonts";

// Vidéo 1 (v2) : « Ton cahier déborde ? » — trait fin + aplats pastel, vertical 1080x1920.
// Style inspiré des pubs animées d'apps (références dans references/mcb-juice), aux couleurs SOLID.
// Son : musique et bruitages originaux générés par scripts/generer_audio.py.

const plein: React.CSSProperties = { position: "absolute", inset: 0, width: 1080, height: 1920 };
const VB = "0 0 1080 1920";
const deplace = (f: Forme[], t: string): Forme[] => f.map((x) => ({ ...x, t: x.t ? `${t} ${x.t}` : t }));

const Son: React.FC<{ a: number; nom: string; volume?: number }> = ({ a, nom, volume = 0.8 }) => (
  <Sequence from={a} layout="none">
    <Audio src={staticFile(`sons/${nom}.wav`)} volume={volume} />
  </Sequence>
);

/** Caméra : zoom lent vers l'avant (parallaxe : le fond bouge moins que le premier plan) */
const Camera: React.FC<{ children: React.ReactNode; de?: number; a?: number; origine?: string }> = ({
  children,
  de = 1,
  a = 1.06,
  origine = "50% 60%",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(frame, [0, durationInFrames], [de, a]);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origine }}>{children}</AbsoluteFill>;
};

// 1. Problème : le cahier
const SceneCahier: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.lavande} blob={pastels.mentheVive} />
    <Titre lignes={["TON CAHIER", "DÉBORDE ?"]} surligne={1} />
    <Camera>
      <Dessin mode="aplat" viewBox={VB} style={plein} debut={8} decalage={1} trace={10} formes={deplace(cahier, "translate(470 880) scale(0.58)")}>
        <Ecrit x={560} y={1050} t="Riz : 5 ? 3 ?" taille={30} debut={40} ancre="start" />
        <Ecrit x={560} y={1100} t="Crédit Rakoto ???" taille={30} debut={46} ancre="start" />
        <Ecrit x={830} y={1180} t="?!" taille={110} couleur={crayons.rouge} debut={55} rot={12} />
      </Dessin>
      <Perso x={290} y={1580} pose="hanches" echelle={1.25} />
    </Camera>
    <Bulle texte="Il reste combien de riz ?!" debut={50} left={90} top={600} taille={46} />
    <Son a={10} nom="griffonnage" volume={0.5} />
    <Son a={50} nom="pop" />
  </AbsoluteFill>
);

// 2. Problème : la poissonnerie
const ScenePoisson: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.menthe} blob={pastels.cyanVif} forme={1} />
    <Titre lignes={["CHAQUE KILO", "COMPTE."]} surligne={0} marqueur="#8FDDF7" />
    <Camera origine="50% 55%">
      <Dessin mode="aplat" viewBox={VB} style={plein} debut={6} decalage={1} trace={10} formes={deplace(poissonnerie, "translate(40 640)")}>
        <Ecrit x={295} y={1110} t="Thon" taille={34} couleur="#fff" debut={40} />
        <Ecrit x={295} y={1152} t="18 000/kg" taille={28} couleur="#fff" debut={43} />
        <Ecrit x={540} y={898} t="POISSONNERIE" taille={62} couleur={MARINE} debut={30} />
      </Dessin>
    </Camera>
    <Bulle texte="Hier, j'ai vendu combien ?" debut={48} left={330} top={980} queue="droite" taille={44} />
    <Son a={0} nom="whoosh" volume={0.6} />
    <Son a={48} nom="pop" />
  </AbsoluteFill>
);

// 3. Solution : la vente met le stock à jour
const SceneVente: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.cyan} blob={pastels.lavandeVive} />
    <Titre lignes={["UNE VENTE.", "LE STOCK SUIT."]} surligne={1} />
    <Camera a={1.04}>
      <Perso x={215} y={1590} pose="pointe" />
      <Telephone trait debut={10} largeur={470} style={{ left: 520, top: 560 }}>
        <EcranVente debut={22} />
      </Telephone>
      <Etincelles x={755} y={1000} debut={84} />
      <StyloTrace d="M720,1170 C1010,1160 1010,1300 735,1305 C470,1310 470,1170 700,1167" debut={100} duree={26} />
    </Camera>
    <Son a={0} nom="whoosh" volume={0.6} />
    <Son a={36} nom="clic" volume={0.5} />
    <Son a={46} nom="clic" volume={0.5} />
    <Son a={56} nom="clic" volume={0.5} />
    <Son a={82} nom="ding" volume={0.7} />
    <Son a={100} nom="griffonnage" volume={0.45} />
  </AbsoluteFill>
);

// 4. Solution : la vente en ligne
const SceneEnLigne: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.lavande} blob={pastels.cyanVif} />
    <Titre lignes={["VENTE EN LIGNE ?", "MÊME STOCK."]} taille={104} surligne={1} marqueur="#8FDDF7" />
    <Camera a={1.04}>
      <Telephone trait debut={6} largeur={420} style={{ left: 70, top: 540 }}>
        <EcranChat debut={14} />
      </Telephone>
      <StyloTrace d="M420,1180 C520,1240 560,1300 600,1330" debut={80} duree={14} couleur="#15334D" largeur={6} />
      <CarteCommande debut={92} style={{ left: 545, top: 1180 }} />
      <Etincelles x={990} y={1185} debut={128} />
    </Camera>
    <Son a={0} nom="whoosh" volume={0.6} />
    <Son a={22} nom="pop" volume={0.5} />
    <Son a={44} nom="pop" volume={0.5} />
    <Son a={66} nom="pop" volume={0.5} />
    <Son a={92} nom="whoosh" volume={0.5} />
    <Son a={126} nom="ding" volume={0.7} />
  </AbsoluteFill>
);

// 5. Solution : la livraison
const SceneLivraison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arrivee = spring({ frame: frame - 6, fps, config: { damping: 18, stiffness: 60 } });
  const x = interpolate(arrivee, [0, 1], [-900, 0]);
  const cahot = Math.sin(frame / 2.2) * 3 * (1 - arrivee * 0.7);
  return (
    <AbsoluteFill>
      <Fond couleur={pastels.menthe} blob={pastels.cyanVif} forme={1} top={700} />
      <Titre lignes={["LIVRÉ ?", "C'EST NOTÉ."]} surligne={1} />
      <Camera a={1.04}>
        <div style={{ ...plein, transform: `translate(${x}px, ${cahot}px)` }}>
          <Dessin mode="aplat" viewBox={VB} style={plein} debut={4} decalage={1} trace={8} formes={deplace(moto, "translate(-100 760)")}>
            <Ecrit x={150} y={1390} t="SOLID" taille={42} couleur={MARINE} debut={30} />
          </Dessin>
        </div>
        <Vitesse x={40 + x * 0.2} y={1400} debut={6} fin={40} />
        <Telephone trait debut={34} largeur={380} style={{ left: 660, top: 520 }}>
          <EcranLivraison debut={44} />
        </Telephone>
        <Etincelles x={850} y={1170} debut={104} />
      </Camera>
      <Son a={0} nom="whoosh" volume={0.7} />
      <Son a={70} nom="clic" volume={0.5} />
      <Son a={95} nom="clic" volume={0.5} />
      <Son a={102} nom="ding" volume={0.7} />
    </AbsoluteFill>
  );
};

const Vignette: React.FC<{ formes: Forme[]; top: number; nom: string; badge: string; debut: number }> = ({ formes, top, nom, badge, debut }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - debut, fps, config: { damping: 16 } });
  return (
    <div style={{ position: "absolute", left: 70, top, width: 940, height: 330, transform: `translateX(${interpolate(s, [0, 1], [1100, 0])}px) rotate(${(1 - s) * 4}deg)` }}>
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

// 6. Tous les commerces
const SceneMetiers: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.lavande} />
    <Titre lignes={["SOLID S'ADAPTE", "À TON COMMERCE."]} taille={96} surligne={1} />
    <Vignette formes={epicerie} top={540} nom="Épicerie" badge="Vente enregistrée ✓" debut={6} />
    <Vignette formes={poissonnerie} top={920} nom="Poissonnerie" badge="Stock à jour ✓" debut={22} />
    <Vignette formes={quincaillerie} top={1300} nom="Quincaillerie" badge="Commande notée ✓" debut={38} />
    <Son a={0} nom="whoosh" volume={0.6} />
    <Son a={6} nom="whoosh" volume={0.35} />
    <Son a={22} nom="whoosh" volume={0.35} />
    <Son a={38} nom="whoosh" volume={0.35} />
    <Son a={42} nom="pop" volume={0.6} />
    <Son a={58} nom="pop" volume={0.6} />
    <Son a={74} nom="pop" volume={0.6} />
  </AbsoluteFill>
);

// 7. Le patron voit tout
const SceneChiffres: React.FC = () => (
  <AbsoluteFill>
    <Fond couleur={pastels.cyan} blob={pastels.lavandeVive} />
    <Titre lignes={["TES CHIFFRES,", "PARTOUT."]} surligne={1} />
    <Camera a={1.05}>
      <Perso x={250} y={1590} pose="salue" />
      <Telephone trait debut={12} largeur={440} style={{ left: 560, top: 600 }}>
        <EcranTableau debut={24} />
      </Telephone>
    </Camera>
    <Bulle texte="Trop facile !" debut={60} left={70} top={560} taille={52} />
    <Son a={0} nom="whoosh" volume={0.6} />
    <Son a={60} nom="pop" />
  </AbsoluteFill>
);

// 8. Fin : logo animé, slogan, appel à l'action, Google Play
const SceneFin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mots = slogan.split(" ");
  const cta = spring({ frame: frame - 52, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <Fond couleur={pastels.lavande} />
      <Craie
        debut={0}
        traces={[
          "M-20,300 C160,220 260,390 420,290 C560,200 520,120 440,160",
          "M760,220 q60,-50 120,0 q60,50 120,0",
          "M60,1650 C200,1570 330,1720 470,1630 C600,1550 700,1710 860,1630",
          "M120,1230 c-40,-60 40,-110 80,-60 c30,40 -20,90 -60,60",
        ]}
      />
      <LogoAnime debut={4} left={380} top={250} largeur={320} />
      <div style={{ position: "absolute", top: 880, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 74, color: MARINE }}>
        {mots.map((m, i) => {
          const s = spring({ frame: frame - 30 - i * 6, fps, config: { damping: 12 } });
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 10px", transform: `translateY(${(1 - s) * 50}px) scale(${0.6 + s * 0.4})`, opacity: s }}>
              {m}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1010,
          left: 110,
          right: 110,
          background: crayons.vert,
          borderRadius: 40,
          padding: "30px 40px",
          textAlign: "center",
          fontFamily,
          color: "white",
          transform: `scale(${cta})`,
        }}
      >
        <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.1 }}>On cherche nos premières boutiques pilotes</div>
        <div style={{ fontSize: 38, marginTop: 12 }}>Écris-nous en message privé</div>
      </div>
      <BadgeStore debut={70} top={1300} />
      <Manuscrit texte={"Avançons\nensemble"} left={660} top={1470} debut={88} taille={78} />
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={14} nom="ding" volume={0.6} />
      <Son a={52} nom="pop" />
      <Son a={70} nom="pop" />
    </AbsoluteFill>
  );
};

export const dureesTrait = [110, 105, 165, 165, 150, 150, 130, 170];
const TR = 14;
export const dureeTrait = dureesTrait.reduce((a, b) => a + b, 0) - TR * (dureesTrait.length - 1);

const Musique: React.FC<{ fichier: string }> = ({ fichier }) => {
  const { durationInFrames } = useVideoConfig();
  return (
    <Audio
      src={staticFile(fichier)}
      volume={(f) => interpolate(f, [0, 10, durationInFrames - 45, durationInFrames], [0, 0.5, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
  );
};

export const TraitBoutiques: React.FC<{ musique?: boolean; fichierMusique?: string }> = ({
  musique = true,
  fichierMusique = "musiques/mixkit/mixkit-corporate-124.mp3",
}) => {
  const scenes = [<SceneCahier />, <ScenePoisson />, <SceneVente />, <SceneEnLigne />, <SceneLivraison />, <SceneMetiers />, <SceneChiffres />, <SceneFin />];
  return (
    <AbsoluteFill style={{ backgroundColor: pastels.lavande }}>
      <PencilDefs />
      {musique ? <Musique fichier={fichierMusique} /> : null}
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={dureesTrait[i]}>{s}</TransitionSeries.Sequence>
            {i < scenes.length - 1 ? (
              <TransitionSeries.Transition
                presentation={i === scenes.length - 2 ? fade() : slide({ direction: i % 2 ? "from-bottom" : "from-right" })}
                timing={i === scenes.length - 2 ? linearTiming({ durationInFrames: TR }) : springTiming({ config: { damping: 200 }, durationInFrames: TR })}
              />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
