"use client";

import { useRankingStore } from "@/hooks/useRankingStore";
import { THEMES } from "@/lib/themes";
import { ThemeThumbnail } from "./ThemeThumbnail";

export function ThemeSelector() {
  const { state, dispatch } = useRankingStore();

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        テーマ
      </label>
      <div className="grid grid-cols-5 gap-2">
        {THEMES.map((theme) => (
          <ThemeThumbnail
            key={theme.id}
            theme={theme}
            selected={state.themeId === theme.id}
            onClick={() =>
              dispatch({ type: "SET_THEME", payload: theme.id })
            }
          />
        ))}
      </div>
    </div>
  );
}
