"use client";

import { useRankingStore } from "@/hooks/useRankingStore";
import { IMAGE_SIZES } from "@/lib/constants";
import { ImageSizeId } from "@/types";

export function SizeSelector() {
  const { state, dispatch } = useRankingStore();

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        画像サイズ
      </label>
      <div className="flex gap-2">
        {IMAGE_SIZES.map((size) => (
          <button
            key={size.id}
            onClick={() =>
              dispatch({
                type: "SET_SIZE",
                payload: size.id as ImageSizeId,
              })
            }
            className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all ${
              state.sizeId === size.id
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-gray-200 text-gray-600 hover:border-gray-400"
            }`}
          >
            {size.label}
          </button>
        ))}
      </div>
    </div>
  );
}
