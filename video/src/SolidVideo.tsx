import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { z } from "zod";
import { TextScene } from "./scenes/TextScene";
import { LogoScene } from "./scenes/LogoScene";
import { FPS } from "./theme";

export const TRANSITION = 10; // images

export const solidVideoSchema = z.object({
  scenes: z.array(
    z.object({
      duree_s: z.number(),
      titre: z.string(),
      sousTitre: z.string().optional(),
      variante: z.enum(["clair", "accent", "sombre"]),
    }),
  ),
  fin: z.object({ duree_s: z.number(), appel: z.string().optional() }),
});

export type SolidVideoProps = z.infer<typeof solidVideoSchema>;

export const dureeTotale = (p: SolidVideoProps) =>
  p.scenes.reduce((a, s) => a + Math.round(s.duree_s * FPS), 0) +
  Math.round(p.fin.duree_s * FPS) -
  p.scenes.length * TRANSITION;

// Modèle générique : une suite de scènes texte, puis le logo. Les vidéos plus riches
// (captures d'écran, voix off, sous-titres animés) ajoutent leurs propres scènes.
export const SolidVideo: React.FC<SolidVideoProps> = ({ scenes, fin }) => (
  <TransitionSeries>
    {scenes.map((s, i) => (
      <React.Fragment key={i}>
        <TransitionSeries.Sequence durationInFrames={Math.round(s.duree_s * FPS)}>
          <TextScene titre={s.titre} sousTitre={s.sousTitre} variante={s.variante} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
      </React.Fragment>
    ))}
    <TransitionSeries.Sequence durationInFrames={Math.round(fin.duree_s * FPS)}>
      <LogoScene appel={fin.appel} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
