export interface RankingItem {
  id: string;
  text: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  background: string;
  textColor: string;
  accentColor: string;
  rankNumberColor: string;
  defaultTitleFont: string;
  defaultItemFont: string;
  decorations?: ThemeDecoration[];
}

export interface ThemeDecoration {
  type: "circle" | "line" | "dots" | "grid" | "wave";
  color: string;
  opacity: number;
  position: string;
  size?: string;
}

export interface FontOption {
  id: string;
  name: string;
  category: "japanese" | "english";
  cssVariable: string;
}

export type ImageSizeId = "story" | "post";

export interface ImageSize {
  id: ImageSizeId;
  label: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface RankingState {
  title: string;
  items: RankingItem[];
  themeId: string;
  titleFontId: string;
  itemFontId: string;
  sizeId: ImageSizeId;
}

export type RankingAction =
  | { type: "SET_TITLE"; payload: string }
  | { type: "PARSE_TEXT"; payload: string }
  | { type: "ADD_ITEM" }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_ITEM_TEXT"; payload: { id: string; text: string } }
  | { type: "REORDER_ITEMS"; payload: RankingItem[] }
  | { type: "SET_THEME"; payload: string }
  | { type: "SET_TITLE_FONT"; payload: string }
  | { type: "SET_ITEM_FONT"; payload: string }
  | { type: "SET_SIZE"; payload: ImageSizeId };
