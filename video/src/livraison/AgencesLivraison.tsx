import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { getLength, getPointAtLength } from "@remotion/paths";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { iris } from "@remotion/transitions/iris";
import { Telephone } from "../crayon/ecrans";
import { BadgeStore, Etincelles, LogoAnime } from "../crayon/anim-pro";
import { C, Epingle, Etiquettes, FondGrille, Plan, Son, Tournee, plein } from "./style-carte";
import { EcranAppels, EcranEquipe, EcranFinance, EcranMissions } from "./ecrans-livraison";
import { slogan } from "../theme";
import { fontFamily } from "../fonts";

// Vidéo 2 : « Il est où mon colis ? » — pour les agences de livraison. Style carte et itinéraires.

const SousTitre: React.FC<{ t: string; debut: number; top: number }> = ({ t, debut, top }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [debut, debut + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, fontFamily, fontWeight: 700, fontSize: 48, color: C.marine, opacity: o, transform: `translateY(${(1 - o) * 20}px)` }}>
      {t}
    </div>
  );
};

// 1. Le client appelle sans arrêt
const SceneAppels: React.FC = () => {
  const frame = useCurrentFrame();
  const vibre = frame > 8 && frame < 70 ? Math.sin(frame * 2.4) * 3 : 0;
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.brume} />
      <Etiquettes lignes={["« AIZA", "NY ENTAKO? »"]} accent={1} accentCouleur={C.rouge} taille={96} />
      <SousTitre t="Miantso indray ny mpanjifa…" debut={40} top={520} />
      <div style={{ ...plein, transform: `rotate(${vibre}deg)`, transformOrigin: "540px 1150px" }}>
        <Telephone trait debut={4} largeur={440} style={{ left: 320, top: 640 }}>
          <EcranAppels debut={6} />
        </Telephone>
      </div>
      <Son a={8} nom="sonnerie" volume={0.45} />
      <Son a={20} nom="notif" volume={0.5} />
      <Son a={34} nom="notif" volume={0.5} />
      <Son a={48} nom="notif" volume={0.5} />
      <Son a={62} nom="notif" volume={0.5} />
    </AbsoluteFill>
  );
};

// 2. Les BL papier se perdent
const Feuille: React.FC<{ i: number }> = ({ i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6 - i * 6, fps, config: { damping: 11, stiffness: 70 } });
  const x = [120, 520, 300, 640, 180, 470][i];
  const y = [760, 700, 1020, 1000, 1260, 1290][i];
  const r = [-14, 9, 6, -10, 12, -6][i];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 360,
        height: 250,
        background: "white",
        borderRadius: 10,
        boxShadow: "0 18px 30px -18px rgba(21,51,77,0.45)",
        transform: `translateY(${(1 - s) * -1400}px) rotate(${r + (1 - s) * 40}deg)`,
        padding: 20,
        boxSizing: "border-box",
        fontFamily,
        color: C.marine,
      }}
    >
      <div style={{ fontWeight: 800, fontSize: 24 }}>BON DE LIVRAISON</div>
      <div style={{ fontSize: 18, opacity: 0.6 }}>N° 04{50 + i}</div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{ height: 8, background: "#E3E8EE", borderRadius: 4, marginTop: 14, width: `${90 - k * 12}%` }} />
      ))}
    </div>
  );
};

const SceneBL: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tampon = spring({ frame: frame - 52, fps, config: { damping: 8, stiffness: 200 } });
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.fondBleu} />
      <Etiquettes lignes={["BL AN-TARATASY", "= FIFANDIRANA."]} accent={1} accentCouleur={C.rouge} taille={88} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Feuille key={i} i={i} />
      ))}
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 1080,
          border: `10px solid ${C.rouge}`,
          color: C.rouge,
          fontFamily,
          fontWeight: 800,
          fontSize: 110,
          padding: "6px 34px",
          borderRadius: 18,
          transform: `scale(${3 - tampon * 2}) rotate(-12deg)`,
          opacity: tampon,
          background: "rgba(255,255,255,0.6)",
        }}
      >
        VERY?
      </div>
      <SousTitre t="« Tsy nahazo an'izany mihitsy aho. »" debut={70} top={1640} />
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={8} nom="whoosh" volume={0.3} />
      <Son a={20} nom="whoosh" volume={0.3} />
      <Son a={32} nom="whoosh" volume={0.3} />
      <Son a={54} nom="pop" volume={0.9} />
    </AbsoluteFill>
  );
};

// 3. Les tournées planifiées sur la carte
const ROUTE =
  "M170,1010 C260,980 330,900 360,820 S420,700 480,690 C560,680 600,600 605,520 S700,420 760,410 C840,400 850,340 855,310 S875,265 900,250";
const ARRETS: [number, string][] = [
  [0, "Fiaingana"],
  [0.37, "Analakely"],
  [0.7, "Ivandry"],
  [1, "Ankorondrano"],
];

const SceneCarte: React.FC = () => {
  const frame = useCurrentFrame();
  const len = getLength(ROUTE);
  const debut = 34;
  const duree = 170;
  const p = interpolate(frame, [debut, debut + duree], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [0, 250], [1, 1.07]);
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.fondVert} />
      <Etiquettes lignes={["VOALAMINA MIALOHA", "NY FANATERANA."]} taille={76} accent={1} />
      <div style={{ position: "absolute", left: 40, top: 540, width: 1000, height: 1020, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.marine}` }}>
        <svg viewBox="0 30 1080 1100" width={1000} height={1020} style={{ transform: `scale(${zoom})`, transformOrigin: "50% 60%" }}>
          <Plan />
          <Tournee d={ROUTE} debut={debut} duree={duree} />
          {ARRETS.map(([f, nom], i) => {
            const pt = getPointAtLength(ROUTE, f * len) ?? { x: 0, y: 0 };
            return <Epingle key={nom} x={pt.x} y={pt.y} n={i ? String(i) : "D"} debut={10 + i * 7} fait={i > 0 && p >= f - 0.01} label={nom} gauche={i === 3} />;
          })}
        </svg>
      </div>
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={10} nom="pop" volume={0.5} />
      <Son a={17} nom="pop" volume={0.5} />
      <Son a={24} nom="pop" volume={0.5} />
      <Son a={31} nom="pop" volume={0.5} />
      <Son a={debut + Math.round(duree * 0.37)} nom="notif" volume={0.6} />
      <Son a={debut + Math.round(duree * 0.7)} nom="notif" volume={0.6} />
      <Son a={debut + duree} nom="ding" volume={0.7} />
    </AbsoluteFill>
  );
};

// 4. Le livreur confirme, avec preuve
const SceneMissions: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = interpolate(frame, [64, 66, 74], [0, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.brume} />
      <Etiquettes lignes={["MANAMARINA", "NY MPITATITRA.", "MISY POROFO."]} accent={2} taille={78} />
      <Telephone trait debut={4} largeur={440} style={{ left: 320, top: 660 }}>
        <EcranMissions debut={8} />
      </Telephone>
      <Etincelles x={540} y={1400} debut={70} rayon={120} />
      <AbsoluteFill style={{ background: "white", opacity: flash }} />
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={60} nom="clic" volume={0.6} />
      <Son a={64} nom="declic" volume={0.8} />
      <Son a={72} nom="ding" volume={0.7} />
    </AbsoluteFill>
  );
};

// 5. Le responsable voit toute l'équipe
const SceneEquipe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.fondBleu} />
      <Etiquettes lignes={["HITANAO INDRAY MIJERY", "NY EKIPANAO."]} accent={1} taille={74} />
      <div style={{ position: "absolute", left: 70, top: 600, width: 940, transform: `translateY(${(1 - s) * 400}px)`, opacity: s }}>
        <EcranEquipe debut={10} />
      </div>
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={80} nom="notif" volume={0.6} />
    </AbsoluteFill>
  );
};

// 5b. Finance
const SceneFinance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.brume} />
      <Etiquettes lignes={["VOLA MIDITRA SY MIVOAKA,", "MAZAVA AVOKOA."]} accent={1} taille={62} />
      <div style={{ position: "absolute", left: 70, top: 600, width: 940, transform: `translateY(${(1 - s) * 400}px)`, opacity: s }}>
        <EcranFinance debut={10} />
      </div>
      <Etincelles x={540} y={760} debut={72} rayon={140} />
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={72} nom="ding" volume={0.6} />
    </AbsoluteFill>
  );
};

// 6. Fin
const SceneFin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mots = slogan.split(" ");
  const cta = spring({ frame: frame - 50, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <FondGrille couleur={C.fondVert} />
      <LogoAnime debut={4} left={380} top={250} largeur={320} />
      <div style={{ position: "absolute", top: 880, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 74, color: C.marine }}>
        {mots.map((m, i) => {
          const s = spring({ frame: frame - 28 - i * 6, fps, config: { damping: 12 } });
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 10px", transform: `translateY(${(1 - s) * 50}px)`, opacity: s }}>
              {m}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1010,
          left: 100,
          right: 100,
          background: C.marine,
          borderRadius: 40,
          padding: "30px 40px",
          textAlign: "center",
          fontFamily,
          color: "white",
          transform: `scale(${cta})`,
        }}
      >
        <div style={{ fontSize: 34, color: C.vertClair, fontWeight: 800, letterSpacing: 2 }}>ORINASA MPANATITRA ENTANA</div>
        <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.1, marginTop: 10 }}>Andao ho mpiara-miasa pilote</div>
        <div style={{ fontSize: 36, marginTop: 12, opacity: 0.9 }}>Mandefasa hafatra aminay</div>
      </div>
      <BadgeStore debut={70} top={1340} texteHaut="TSY HO ELA AMIN'NY" />
      <Son a={0} nom="whoosh" volume={0.6} />
      <Son a={14} nom="ding" volume={0.6} />
      <Son a={50} nom="pop" />
      <Son a={70} nom="pop" />
    </AbsoluteFill>
  );
};

export const dureesLivraison = [170, 160, 250, 215, 195, 215, 210];
const TR = 14;
export const dureeLivraison = dureesLivraison.reduce((a, b) => a + b, 0) - TR * (dureesLivraison.length - 1);

export const AgencesLivraison: React.FC<{ musique?: boolean; fichierMusique?: string }> = ({
  musique = true,
  fichierMusique = "musiques/mixkit/mixkit-corporate-124.mp3",
}) => {
  const { durationInFrames } = useVideoConfig();
  const scenes = [<SceneAppels />, <SceneBL />, <SceneCarte />, <SceneMissions />, <SceneEquipe />, <SceneFinance />, <SceneFin />];
  const transitions = [
    wipe({ direction: "from-left" }),
    iris({ width: 1080, height: 1920 }),
    slide({ direction: "from-bottom" }),
    wipe({ direction: "from-right" }),
    iris({ width: 1080, height: 1920 }),
    slide({ direction: "from-right" }),
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: C.brume }}>
      {musique ? (
        <Audio
          src={staticFile(fichierMusique)}
          volume={(f) => interpolate(f, [0, 10, durationInFrames - 45, durationInFrames], [0, 0.45, 0.45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      ) : null}
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={dureesLivraison[i]}>{s}</TransitionSeries.Sequence>
            {i < scenes.length - 1 ? (
              <TransitionSeries.Transition
                presentation={transitions[i] as ReturnType<typeof wipe>}
                timing={i % 2 ? linearTiming({ durationInFrames: TR }) : springTiming({ config: { damping: 200 }, durationInFrames: TR })}
              />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
