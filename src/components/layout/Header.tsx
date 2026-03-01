"use client";

import { APP_NAME } from "@/lib/constants";

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold text-gray-900">{APP_NAME}</h1>
        <p className="text-xs text-gray-500 hidden sm:block">
          テキストからランキング画像を作成
        </p>
      </div>
    </header>
  );
}
