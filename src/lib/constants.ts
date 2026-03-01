import { ImageSize } from "@/types";

export const APP_NAME = "Ranking Maker";

export const MAX_RANKING_ITEMS = 5;

export const IMAGE_SIZES: ImageSize[] = [
  {
    id: "story",
    label: "Story (9:16)",
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
  },
  {
    id: "post",
    label: "Post (4:5)",
    width: 1080,
    height: 1350,
    aspectRatio: "4/5",
  },
];

export const DEFAULT_THEME_ID = "gradient-pop";
export const DEFAULT_TITLE_FONT_ID = "noto-sans-jp";
export const DEFAULT_ITEM_FONT_ID = "noto-sans-jp";
export const DEFAULT_SIZE_ID = "story" as const;
