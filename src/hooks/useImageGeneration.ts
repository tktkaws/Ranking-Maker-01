"use client";

import { useCallback, useState } from "react";
import { toPng } from "html-to-image";

interface UseImageGenerationOptions {
  ref: React.RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  fileName?: string;
}

export function useImageGeneration({
  ref,
  width,
  height,
  fileName = "ranking",
}: UseImageGenerationOptions) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePng = useCallback(async (): Promise<string | null> => {
    if (!ref.current) return null;
    setIsGenerating(true);

    try {
      const options = {
        width,
        height,
        pixelRatio: 1,
        cacheBust: true,
      };

      // Safari workaround: first call sometimes has missing fonts/images
      // discard the first result and use the second
      await toPng(ref.current, options);
      const dataUrl = await toPng(ref.current, options);
      return dataUrl;
    } catch (error) {
      console.error("Image generation failed:", error);
      return null;
    } finally {
      setIsGenerating(false);
    }
  }, [ref, width, height]);

  const download = useCallback(async () => {
    const dataUrl = await generatePng();
    if (!dataUrl) return;

    const link = document.createElement("a");
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
  }, [generatePng, fileName]);

  return { generatePng, download, isGenerating };
}
