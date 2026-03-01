"use client";

import { createContext, useContext } from "react";
import { RankingState, RankingAction } from "@/types";
import { parseTextToItems } from "@/lib/parser";
import {
  DEFAULT_THEME_ID,
  DEFAULT_TITLE_FONT_ID,
  DEFAULT_ITEM_FONT_ID,
  DEFAULT_SIZE_ID,
  MAX_RANKING_ITEMS,
} from "@/lib/constants";

export const initialState: RankingState = {
  title: "My Top 5",
  items: [],
  themeId: DEFAULT_THEME_ID,
  titleFontId: DEFAULT_TITLE_FONT_ID,
  itemFontId: DEFAULT_ITEM_FONT_ID,
  sizeId: DEFAULT_SIZE_ID,
};

export function rankingReducer(
  state: RankingState,
  action: RankingAction
): RankingState {
  switch (action.type) {
    case "SET_TITLE":
      return { ...state, title: action.payload };

    case "PARSE_TEXT": {
      const parsed = parseTextToItems(action.payload);
      return { ...state, items: parsed };
    }

    case "ADD_ITEM": {
      if (state.items.length >= MAX_RANKING_ITEMS) return state;
      return {
        ...state,
        items: [
          ...state.items,
          { id: crypto.randomUUID(), text: "" },
        ],
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_ITEM_TEXT":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, text: action.payload.text }
            : item
        ),
      };

    case "REORDER_ITEMS":
      return { ...state, items: action.payload };

    case "SET_THEME":
      return { ...state, themeId: action.payload };

    case "SET_TITLE_FONT":
      return { ...state, titleFontId: action.payload };

    case "SET_ITEM_FONT":
      return { ...state, itemFontId: action.payload };

    case "SET_SIZE":
      return { ...state, sizeId: action.payload };

    default:
      return state;
  }
}

interface RankingContextValue {
  state: RankingState;
  dispatch: React.Dispatch<RankingAction>;
}

export const RankingContext = createContext<RankingContextValue | null>(null);

export function useRankingStore(): RankingContextValue {
  const ctx = useContext(RankingContext);
  if (!ctx) {
    throw new Error("useRankingStore must be used within RankingProvider");
  }
  return ctx;
}
