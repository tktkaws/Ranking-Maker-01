"use client";

import { ThemeDefinition } from "@/types";

interface Props {
  theme: ThemeDefinition;
  selected: boolean;
  onClick: () => void;
}

export function ThemeThumbnail({ theme, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-lg overflow-hidden w-full aspect-[4/5] border-2 transition-all ${
        selected
          ? "border-indigo-500 ring-2 ring-indigo-200 scale-105"
          : "border-gray-200 hover:border-gray-400"
      }`}
    >
      <div
        className="absolute inset-0"
        style={{ background: theme.background }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-2">
        <div
          className="text-[8px] font-bold truncate w-full text-center"
          style={{ color: theme.textColor }}
        >
          {theme.name}
        </div>
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex items-center gap-1 w-full px-1"
          >
            <span
              className="text-[7px] font-bold"
              style={{ color: theme.rankNumberColor }}
            >
              {n}
            </span>
            <div
              className="h-1.5 rounded-full flex-1"
              style={{ backgroundColor: `${theme.textColor}33` }}
            />
          </div>
        ))}
      </div>
    </button>
  );
}
