"use client";

import { useState } from "react";
import { useRankingStore } from "@/hooks/useRankingStore";

export function TextInput() {
  const { dispatch } = useRankingStore();
  const [text, setText] = useState("");

  const handleParse = () => {
    if (text.trim()) {
      dispatch({ type: "PARSE_TEXT", payload: text });
      setText("");
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        テキストを貼り付け
      </label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`1. 項目A\n2. 項目B\n3. 項目C\n4. 項目D\n5. 項目E`}
        rows={6}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-none"
      />
      <button
        onClick={handleParse}
        disabled={!text.trim()}
        className="mt-2 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        ランキングに反映
      </button>
    </div>
  );
}
