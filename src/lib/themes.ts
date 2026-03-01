import { ThemeDefinition } from "@/types";

export const THEMES: ThemeDefinition[] = [
  {
    id: "gradient-pop",
    name: "Gradient Pop",
    background: "linear-gradient(135deg, #667eea 0%, #e91e93 50%, #f093fb 75%, #f5576c 100%)",
    textColor: "#ffffff",
    accentColor: "#ffd700",
    rankNumberColor: "#ffd700",
    defaultTitleFont: "poppins",
    defaultItemFont: "noto-sans-jp",
    decorations: [
      { type: "circle", color: "rgba(255,255,255,0.1)", opacity: 0.1, position: "top: 5%; right: 5%", size: "200px" },
      { type: "circle", color: "rgba(255,255,255,0.08)", opacity: 0.08, position: "bottom: 10%; left: -5%", size: "300px" },
    ],
  },
  {
    id: "dark-neon",
    name: "Dark Neon",
    background: "linear-gradient(160deg, #0f0c29 0%, #1a1a2e 50%, #16213e 100%)",
    textColor: "#e0e0e0",
    accentColor: "#00f5d4",
    rankNumberColor: "#f72585",
    defaultTitleFont: "space-grotesk",
    defaultItemFont: "noto-sans-jp",
    decorations: [
      { type: "line", color: "#00f5d4", opacity: 0.3, position: "top: 0; left: 0; right: 0; height: 4px" },
      { type: "line", color: "#f72585", opacity: 0.3, position: "bottom: 0; left: 0; right: 0; height: 4px" },
    ],
  },
  {
    id: "minimal-white",
    name: "Minimal White",
    background: "#ffffff",
    textColor: "#1a1a1a",
    accentColor: "#333333",
    rankNumberColor: "#999999",
    defaultTitleFont: "playfair",
    defaultItemFont: "noto-sans-jp",
    decorations: [
      { type: "line", color: "#e0e0e0", opacity: 1, position: "top: 60px; left: 60px; right: 60px; height: 1px" },
      { type: "line", color: "#e0e0e0", opacity: 1, position: "bottom: 60px; left: 60px; right: 60px; height: 1px" },
    ],
  },
  {
    id: "retro-wave",
    name: "Retro Wave",
    background: "linear-gradient(180deg, #1a0533 0%, #2d1b69 30%, #e91e93 70%, #ff6b35 100%)",
    textColor: "#ffffff",
    accentColor: "#00e5ff",
    rankNumberColor: "#ffe066",
    defaultTitleFont: "bebas-neue",
    defaultItemFont: "noto-sans-jp",
    decorations: [
      { type: "grid", color: "rgba(0,229,255,0.15)", opacity: 0.15, position: "bottom: 0; left: 0; right: 0; height: 40%" },
    ],
  },
  {
    id: "nature-warm",
    name: "Nature Warm",
    background: "linear-gradient(145deg, #ffecd2 0%, #fcb69f 50%, #ee9ca7 100%)",
    textColor: "#3d2c2c",
    accentColor: "#6b4423",
    rankNumberColor: "#c0392b",
    defaultTitleFont: "zen-maru",
    defaultItemFont: "zen-maru",
    decorations: [
      { type: "circle", color: "rgba(255,255,255,0.2)", opacity: 0.2, position: "top: -5%; right: -10%", size: "350px" },
    ],
  },
];

export function getThemeById(id: string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
