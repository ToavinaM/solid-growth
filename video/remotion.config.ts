import { Config } from "@remotion/cli/config";

// Les logos, visuels et musiques restent dans ../assets (source unique pour tout le dépôt).
Config.setPublicDir("../assets");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setPixelFormat("yuv420p"); // lisible sur tous les téléphones
