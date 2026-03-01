"use client";

import { PreviewFrame } from "@/components/preview/PreviewFrame";

interface Props {
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export function PreviewPanel({ previewRef }: Props) {
  return (
    <div className="lg:sticky lg:top-0 lg:h-screen p-4 lg:p-6">
      <PreviewFrame previewRef={previewRef} />
    </div>
  );
}
