"use client";

import { RankingItem } from "@/types";
import { useRankingStore } from "@/hooks/useRankingStore";

interface Props {
  item: RankingItem;
  rank: number;
}

export function RankingItemCard({ item, rank }: Props) {
  const { dispatch } = useRankingStore();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-bold text-gray-400 w-6 text-center shrink-0">
        {rank}
      </span>
      <input
        type="text"
        value={item.text}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_ITEM_TEXT",
            payload: { id: item.id, text: e.target.value },
          })
        }
        placeholder={`${rank}位の項目`}
        className="flex-1 rounded border border-gray-200 px-2 py-1.5 text-sm outline-none focus:border-indigo-400"
      />
      <button
        onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
        className="text-gray-400 hover:text-red-500 transition-colors shrink-0 p-1"
        aria-label="削除"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
