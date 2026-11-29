import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Polices locales (assets/polices) : le rendu fonctionne sans Internet.
export const fontFamily = "Inter";
export const fontMain = "Caveat"; // écriture manuscrite, style crayon

const inter = { "400": "Inter-Regular.otf", "700": "Inter-Bold.otf", "800": "Inter-ExtraBold.otf" } as const;
for (const [weight, file] of Object.entries(inter)) {
  loadFont({ family: fontFamily, url: staticFile(`polices/${file}`), weight, format: "opentype" });
}
for (const weight of ["400", "700"]) {
  loadFont({ family: fontMain, url: staticFile(`polices/caveat-latin-${weight}-normal.woff2`), weight, format: "woff2" });
}
