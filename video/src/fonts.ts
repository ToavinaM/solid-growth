import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Polices locales (assets/polices) : le rendu fonctionne sans Internet.
export const fontFamily = "Inter";

const poids = { "400": "Inter-Regular.otf", "700": "Inter-Bold.otf", "800": "Inter-ExtraBold.otf" } as const;

for (const [weight, file] of Object.entries(poids)) {
  loadFont({ family: fontFamily, url: staticFile(`polices/${file}`), weight, format: "opentype" });
}
