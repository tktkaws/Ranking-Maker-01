import {
  Noto_Sans_JP,
  Noto_Serif_JP,
  M_PLUS_Rounded_1c,
  Zen_Maru_Gothic,
  Kosugi_Maru,
  Sawarabi_Gothic,
  Inter,
  Poppins,
  Playfair_Display,
  Space_Grotesk,
  Righteous,
  Pacifico,
  Bebas_Neue,
  Oswald,
} from "next/font/google";
import { FontOption } from "@/types";

// Japanese fonts
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

const mPlusRounded1c = M_PLUS_Rounded_1c({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mplus-rounded",
  display: "swap",
});

const zenMaruGothic = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-zen-maru",
  display: "swap",
});

const kosugiMaru = Kosugi_Maru({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kosugi-maru",
  display: "swap",
});

const sawarabiGothic = Sawarabi_Gothic({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sawarabi",
  display: "swap",
});

// English fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const righteous = Righteous({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-righteous",
  display: "swap",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

// All font instances for className application
export const allFontInstances = [
  notoSansJP,
  notoSerifJP,
  mPlusRounded1c,
  zenMaruGothic,
  kosugiMaru,
  sawarabiGothic,
  inter,
  poppins,
  playfairDisplay,
  spaceGrotesk,
  righteous,
  pacifico,
  bebasNeue,
  oswald,
];

// Combined className string for all font CSS variables
export const allFontsClassName = allFontInstances
  .map((f) => f.variable)
  .join(" ");

// Font registry for UI selection
export const FONT_REGISTRY: FontOption[] = [
  { id: "noto-sans-jp", name: "Noto Sans JP", category: "japanese", cssVariable: "var(--font-noto-sans-jp)" },
  { id: "noto-serif-jp", name: "Noto Serif JP", category: "japanese", cssVariable: "var(--font-noto-serif-jp)" },
  { id: "mplus-rounded", name: "M PLUS Rounded 1c", category: "japanese", cssVariable: "var(--font-mplus-rounded)" },
  { id: "zen-maru", name: "Zen Maru Gothic", category: "japanese", cssVariable: "var(--font-zen-maru)" },
  { id: "kosugi-maru", name: "Kosugi Maru", category: "japanese", cssVariable: "var(--font-kosugi-maru)" },
  { id: "sawarabi", name: "Sawarabi Gothic", category: "japanese", cssVariable: "var(--font-sawarabi)" },
  { id: "inter", name: "Inter", category: "english", cssVariable: "var(--font-inter)" },
  { id: "poppins", name: "Poppins", category: "english", cssVariable: "var(--font-poppins)" },
  { id: "playfair", name: "Playfair Display", category: "english", cssVariable: "var(--font-playfair)" },
  { id: "space-grotesk", name: "Space Grotesk", category: "english", cssVariable: "var(--font-space-grotesk)" },
  { id: "righteous", name: "Righteous", category: "english", cssVariable: "var(--font-righteous)" },
  { id: "pacifico", name: "Pacifico", category: "english", cssVariable: "var(--font-pacifico)" },
  { id: "bebas-neue", name: "Bebas Neue", category: "english", cssVariable: "var(--font-bebas-neue)" },
  { id: "oswald", name: "Oswald", category: "english", cssVariable: "var(--font-oswald)" },
];

export function getFontById(id: string): FontOption | undefined {
  return FONT_REGISTRY.find((f) => f.id === id);
}
