"use client";

import { useRankingStore } from "@/hooks/useRankingStore";
import { MAX_RANKING_ITEMS } from "@/lib/constants";

export function AddItemButton() {
  const { state, dispatch } = useRankingStore();
  const disabled = state.items.length >= MAX_RANKING_ITEMS;

  return (
    <button
      onClick={() => dispatch({ type: "ADD_ITEM" })}
      disabled={disabled}
      className="w-full rounded-lg border-2 border-dashed border-gray-300 px-4 py-2 text-sm text-gray-500 hover:border-indigo-400 hover:text-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      + 項目を追加（{state.items.length}/{MAX_RANKING_ITEMS}）
    </button>
  );
}
