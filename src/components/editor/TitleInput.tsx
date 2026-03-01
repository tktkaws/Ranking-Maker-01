"use client";

import { useRankingStore } from "@/hooks/useRankingStore";

export function TitleInput() {
  const { state, dispatch } = useRankingStore();

  return (
    <input
      type="text"
      value={state.title}
      onChange={(e) =>
        dispatch({ type: "SET_TITLE", payload: e.target.value })
      }
      placeholder="My Top 5"
      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-shadow"
    />
  );
}
