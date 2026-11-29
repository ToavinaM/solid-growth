import React from "react";
import { Composition } from "remotion";
import { SolidVideo, solidVideoSchema, dureeTotale, SolidVideoProps } from "./SolidVideo";
import { FPS, formats } from "./theme";
import { CrayonBoutiques, dureeCrayon } from "./crayon/CrayonBoutiques";
import { TraitBoutiques, dureeTrait } from "./crayon/TraitBoutiques";
import { AgencesLivraison, dureeLivraison } from "./livraison/AgencesLivraison";

// Exemple de démonstration, modifiable dans Remotion Studio (npm run studio).
const exemple: SolidVideoProps = {
  scenes: [
    { duree_s: 2.5, titre: "Tes ventes\ndans un cahier.", variante: "clair" },
    { duree_s: 3, titre: "SOLID relie tout\nau même endroit.", sousTitre: "Ventes · Stock · Livraisons · Finance", variante: "accent" },
  ],
  fin: { duree_s: 3, appel: "Écris-nous en message privé" },
};

export const RemotionRoot: React.FC = () => (
  <>
    {(Object.keys(formats) as (keyof typeof formats)[]).map((f) => (
      <Composition
        key={f}
        id={`Solid-${f}`}
        component={SolidVideo}
        schema={solidVideoSchema}
        defaultProps={exemple}
        fps={FPS}
        width={formats[f].width}
        height={formats[f].height}
        durationInFrames={dureeTotale(exemple)}
        calculateMetadata={({ props }: { props: SolidVideoProps }) => ({ durationInFrames: dureeTotale(props) })}
      />
    ))}
    <Composition id="Agences-livraison" component={AgencesLivraison} fps={FPS} width={1080} height={1920} durationInFrames={dureeLivraison} />
    <Composition id="Trait-boutiques" component={TraitBoutiques} fps={FPS} width={1080} height={1920} durationInFrames={dureeTrait} />
    <Composition id="Crayon-boutiques" component={CrayonBoutiques} fps={FPS} width={1080} height={1920} durationInFrames={dureeCrayon} />
  </>
);
