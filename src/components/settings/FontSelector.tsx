"use client";

import { useRankingStore } from "@/hooks/useRankingStore";
import { FONT_REGISTRY } from "@/lib/fonts";

export function FontSelector() {
  const { state, dispatch } = useRankingStore();

  const japaneseFonts = FONT_REGISTRY.filter((f) => f.category === "japanese");
  const englishFonts = FONT_REGISTRY.filter((f) => f.category === "english");

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          タイトルフォント
        </label>
        <select
          value={state.titleFontId}
          onChange={(e) =>
            dispatch({ type: "SET_TITLE_FONT", payload: e.target.value })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          <optgroup label="日本語">
            {japaneseFonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="English">
            {englishFonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          項目フォント
        </label>
        <select
          value={state.itemFontId}
          onChange={(e) =>
            dispatch({ type: "SET_ITEM_FONT", payload: e.target.value })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          <optgroup label="日本語">
            {japaneseFonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="English">
            {englishFonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </optgroup>
        </select>
      </div>
    </div>
  );
}
