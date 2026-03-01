"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useRankingStore } from "@/hooks/useRankingStore";
import { IMAGE_SIZES } from "@/lib/constants";
import { RankingPreview } from "./RankingPreview";

interface Props {
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export function PreviewFrame({ previewRef }: Props) {
  const { state } = useRankingStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  const sizeConfig = IMAGE_SIZES.find((s) => s.id === state.sizeId) ?? IMAGE_SIZES[0];

  const calcScale = useCallback(() => {
    if (!containerRef.current) return;
    const { width: cw, height: ch } = containerRef.current.getBoundingClientRect();
    const padding = 32;
    const availW = cw - padding;
    const availH = ch - padding;
    const scaleX = availW / sizeConfig.width;
    const scaleY = availH / sizeConfig.height;
    setScale(Math.min(scaleX, scaleY, 1));
  }, [sizeConfig.width, sizeConfig.height]);

  useEffect(() => {
    calcScale();
    const observer = new ResizeObserver(calcScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, [calcScale]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center overflow-hidden bg-gray-100 rounded-xl"
      style={{ minHeight: 400 }}
    >
      <div
        style={{
          width: sizeConfig.width * scale,
          height: sizeConfig.height * scale,
          position: "relative",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: sizeConfig.width,
            height: sizeConfig.height,
          }}
        >
          <RankingPreview ref={previewRef} state={state} />
        </div>
      </div>
    </div>
  );
}
