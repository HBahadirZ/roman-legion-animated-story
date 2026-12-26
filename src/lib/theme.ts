import { loadFont as loadHand } from "@remotion/google-fonts/PatrickHand";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";

export const HAND = loadHand("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const MARKER = loadMarker("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const C = {
  paper: "#F3EBDD",
  paperDark: "#E4D7C1",
  ink: "#1F1B17",
  roman: "#B8322A",
  romanDark: "#7E1F19",
  gold: "#D9A531",
  german: "#4E7A3A",
  germanDark: "#2F4D23",
  wood: "#8A5A33",
  mud: "#6B4A2E",
  skin: "#F3EBDD",
  storm: "#3B4452",
  stormLight: "#5D6878",
  water: "#4F7FA8",
  grass: "#7FA05A",
  grey: "#9A948A",
  purple: "#6B3F7A",
  night: "#1E2533",
};

export const STROKE = 7;
