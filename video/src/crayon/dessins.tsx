import { R, C, E, L, Forme, Crayon } from "./kit";

// Tous les dessins sont dans un repère 1000 x 1000.

const store = (couleur: Crayon, n = 7): Forme[] => {
  const w = 106;
  const out: Forme[] = [];
  for (let i = 0; i < n; i++) out.push({ d: R(129 + i * w, 290, w, 80), fill: i % 2 ? undefined : couleur });
  let d = "M129,370";
  for (let i = 0; i < n; i++) d += ` q${w / 2},48 ${w},0`;
  out.push({ d, fill: couleur });
  return out;
};

const personne = (x: number, y: number, haut: Crayon, r = 42): Forme[] => [
  { d: `M${x - 85},${y + 140} C${x - 85},${y + 40} ${x + 85},${y + 40} ${x + 85},${y + 140} Z`, fill: haut },
  { d: C(x, y, r), fill: "peau" },
  { d: `M${x - r},${y - 8} Q${x},${y - r - 30} ${x + r},${y - 8}`, w: 6 }, // cheveux
];

export const epicerie: Forme[] = [
  { d: L(40, 900, 960, 900) },
  { d: R(140, 330, 720, 570), fill: "creme" },
  { d: R(290, 190, 420, 100), fill: "marine" },
  ...store("vert"),
  { d: L(190, 480, 810, 480) },
  { d: R(215, 405, 60, 75), fill: "rouge" },
  { d: R(290, 420, 50, 60), fill: "jaune" },
  { d: C(385, 450, 30), fill: "bleuCiel" },
  { d: R(440, 400, 70, 80), fill: "ocre" },
  { d: C(560, 452, 28), fill: "vertClair" },
  { d: R(610, 415, 60, 65), fill: "rose" },
  { d: R(690, 405, 95, 75), fill: "rouge" },
  ...personne(500, 595, "rose"),
  { d: R(180, 700, 640, 200), fill: "brun" },
  { d: L(160, 700, 840, 700), w: 6 },
  { d: "M40,900 L52,790 Q88,770 124,790 L134,900 Z", fill: "sable" },
  { d: "M870,900 L880,800 Q912,782 944,800 L954,900 Z", fill: "sable" },
];

export const poissonnerie: Forme[] = [
  { d: L(40, 900, 960, 900) },
  { d: R(140, 330, 720, 570), fill: "bleuPale" },
  { d: R(260, 190, 480, 100), fill: "bleuCiel" },
  ...store("bleuCiel"),
  { d: R(180, 420, 150, 120), fill: "marine" },
  ...personne(500, 520, "vert"),
  { d: R(170, 650, 660, 90), fill: "gris" },
  { d: L(200, 740, 200, 900) },
  { d: L(800, 740, 800, 900) },
  { d: "M170,650 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0 q30,-28 60,0", fill: "bleuPale" },
  { d: E(290, 615, 70, 26), fill: "bleuCiel" },
  { d: "M360,615 l42,-28 v56 Z", fill: "bleuCiel" },
  { d: C(245, 608, 5), w: 6 },
  { d: E(470, 620, 75, 28), fill: "rouge" },
  { d: "M545,620 l42,-28 v56 Z", fill: "rouge" },
  { d: C(420, 612, 5), w: 6 },
  { d: R(650, 575, 110, 70), fill: "gris" },
  { d: L(660, 575, 750, 575), w: 6 },
];

export const quincaillerie: Forme[] = [
  { d: L(40, 900, 960, 900) },
  { d: R(140, 330, 720, 570), fill: "creme" },
  { d: R(240, 190, 520, 100), fill: "ocre" },
  ...store("ocre"),
  { d: L(190, 480, 810, 480) },
  { d: L(190, 600, 810, 600) },
  { d: R(215, 410, 70, 70), fill: "rouge" },
  { d: E(250, 410, 35, 10) },
  { d: R(305, 410, 70, 70), fill: "bleuCiel" },
  { d: E(340, 410, 35, 10) },
  { d: R(400, 400, 110, 80), fill: "sable" },
  { d: R(540, 425, 120, 18), fill: "brun" }, // manche de marteau
  { d: R(660, 410, 40, 48), fill: "gris" },
  { d: R(220, 530, 120, 70), fill: "sable" },
  { d: R(360, 545, 90, 55), fill: "vert" },
  { d: C(520, 570, 30), fill: "gris" },
  { d: C(520, 570, 10) },
  { d: R(600, 520, 150, 80), fill: "sable" },
  ...personne(500, 690, "marine", 38),
  { d: R(180, 790, 640, 110), fill: "brun" },
  { d: L(160, 790, 840, 790), w: 6 },
];

export const cahier: Forme[] = [
  { d: R(110, 170, 390, 580), fill: "blanc" },
  { d: R(500, 170, 390, 580), fill: "blanc" },
  ...Array.from({ length: 10 }, (_, k) => ({ d: L(140, 250 + k * 50, 470, 250 + k * 50), w: 2, stroke: "#7FC8E0" })),
  ...Array.from({ length: 10 }, (_, k) => ({ d: L(530, 250 + k * 50, 860, 250 + k * 50), w: 2, stroke: "#7FC8E0" })),
  ...Array.from({ length: 12 }, (_, k) => ({ d: C(500, 205 + k * 46, 11), w: 4 })),
  { d: L(150, 382, 450, 368), w: 5, stroke: "#E05A47" },
  { d: L(540, 532, 840, 545), w: 5, stroke: "#E05A47" },
  { d: "M600,860 L880,690 L905,725 L625,895 Z", fill: "jaune" },
  { d: "M600,860 L625,895 L565,905 Z", fill: "sable" },
];

export const patron: Forme[] = [
  { d: R(90, 150, 380, 320), fill: "bleuPale" },
  { d: L(280, 150, 280, 470) },
  { d: L(90, 310, 470, 310) },
  { d: "M80,1000 C80,700 520,700 520,1000 Z", fill: "marine" },
  { d: C(300, 560, 95), fill: "peau" },
  { d: "M205,545 Q300,420 395,545", w: 8 },
  { d: L(0, 930, 1000, 930), w: 5 },
  { d: R(600, 800, 110, 125), fill: "blanc" },
  { d: "M710,825 q45,10 0,70", w: 5 },
  { d: "M630,770 q-15,-30 0,-60", w: 3 },
  { d: "M670,770 q-15,-30 0,-60", w: 3 },
];

// Livreur à moto (repère 1000 x 1000, sol à y = 870)
export const moto: Forme[] = [
  { d: R(150, 540, 200, 150), fill: "ocre" }, // caisse de livraison
  { d: C(260, 800, 70), fill: "blanc", w: 6 },
  { d: C(260, 800, 22) },
  { d: C(680, 800, 70), fill: "blanc", w: 6 },
  { d: C(680, 800, 22) },
  { d: "M260,800 L390,700 L590,700 L680,800", w: 7 },
  { d: "M360,700 Q470,610 600,690 L590,720 L380,720 Z", fill: "bleuCiel" }, // carénage
  { d: R(370, 660, 170, 34), fill: "marine" }, // selle
  { d: "M590,700 L630,610 L680,598", w: 6 },
  { d: C(665, 640, 16), fill: "jaune" },
  { d: "M425,668 L455,520 L525,520 L535,668 Z", fill: "vert" }, // buste
  { d: "M500,555 L640,612", w: 6 }, // bras
  { d: "M470,668 L570,720 L560,790", w: 6 }, // jambe
  { d: C(490, 470, 42), fill: "blanc" }, // tête
  { d: "M446,476 Q490,392 536,476 Z", fill: "rouge" }, // casque
];
