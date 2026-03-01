"use client";

import { useRef } from "react";
import { RankingProvider } from "./providers";
import { Header } from "@/components/layout/Header";
import { EditorPanel } from "@/components/layout/EditorPanel";
import { PreviewPanel } from "@/components/layout/PreviewPanel";
import { ActionBar } from "@/components/layout/ActionBar";

export default function Home() {
  return (
    <RankingProvider>
      <MainPage />
    </RankingProvider>
  );
}

function MainPage() {
  const previewRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-w-7xl mx-auto w-full">
        {/* Left: Editor */}
        <div className="overflow-y-auto lg:max-h-screen lg:border-r border-gray-200">
          <EditorPanel />
        </div>
        {/* Right: Preview */}
        <PreviewPanel previewRef={previewRef} />
      </div>
      {/* Bottom action bar on mobile */}
      <div className="sticky bottom-0 lg:relative">
        <ActionBar previewRef={previewRef} />
      </div>
    </div>
  );
}
