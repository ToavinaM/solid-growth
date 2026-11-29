import { C, E, Forme } from "./kit";

// Personnage SOLID au trait : longiligne, rempli de blanc, cheveux courts marine.
// Repère : pieds au point (0,0), hauteur ≈ 690. Regarde vers la droite.
export type Pose = "bras" | "pointe" | "hanches" | "tient" | "salue";

const bras: Record<Pose, string[]> = {
  bras: ["M-55,-565 L-82,-410 L-72,-275", "M55,-565 L82,-410 L72,-275"],
  pointe: ["M-55,-565 L-82,-410 L-72,-275", "M55,-565 L135,-630 L205,-690"],
  hanches: ["M-55,-565 L-118,-470 L-62,-395", "M55,-565 L118,-470 L62,-395"],
  tient: ["M-55,-565 L-85,-470 L-10,-455", "M55,-565 L85,-470 L30,-455"],
  salue: ["M-55,-565 L-82,-410 L-72,-275", "M55,-565 L120,-650 L110,-750"],
};
const mains: Record<Pose, [number, number][]> = {
  bras: [[-72, -266], [72, -266]],
  pointe: [[-72, -266], [212, -697]],
  hanches: [[-62, -390], [62, -390]],
  tient: [[-6, -455], [26, -455]],
  salue: [[-72, -266], [108, -760]],
};

export const personnage = (x: number, y: number, pose: Pose = "bras", echelle = 1, miroir = false): Forme[] => {
  const t = `translate(${x} ${y}) scale(${miroir ? -echelle : echelle} ${echelle})`;
  const f: Forme[] = [
    { d: "M-42,-380 L-32,-22 L-6,-22 L0,-300 L6,-22 L32,-22 L42,-380 Z", fill: "blanc" }, // pantalon
    { d: E(-22, -12, 28, 11), fill: "marine" },
    { d: E(26, -12, 28, 11), fill: "marine" },
    { d: "M-55,-570 Q0,-585 55,-570 L60,-375 L-60,-375 Z", fill: "blanc" }, // t-shirt
    ...bras[pose].map((d) => ({ d, w: 4 })),
    ...mains[pose].map(([a, b]) => ({ d: C(a, b, 10), fill: "blanc" as const })),
    { d: "M0,-600 L0,-575", w: 4 }, // cou
    { d: C(0, -640, 40), fill: "blanc" }, // tête
    { d: "M-40,-648 Q-36,-700 4,-694 Q38,-690 41,-650 Q20,-668 -10,-662 Q-30,-660 -40,-648 Z", fill: "marine" },
    { d: C(18, -642, 3.5), w: 5 }, // œil
    { d: "M8,-620 q12,9 24,0", w: 3 }, // sourire
  ];
  return f.map((s) => ({ ...s, t }));
};
