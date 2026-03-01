"use client";

import { useCallback, useState } from "react";

export function useWebShare() {
  const [isSharing, setIsSharing] = useState(false);

  const canNativeShare =
    typeof navigator !== "undefined" && !!navigator.share && !!navigator.canShare;

  const shareImage = useCallback(
    async (dataUrl: string, title: string) => {
      setIsSharing(true);
      try {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], "ranking.png", { type: "image/png" });

        if (canNativeShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title,
            text: `${title} - Ranking Maker`,
            files: [file],
          });
        }
      } catch (error) {
        // User cancelled share dialog - not an error
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Share failed:", error);
        }
      } finally {
        setIsSharing(false);
      }
    },
    [canNativeShare]
  );

  return { shareImage, isSharing, canNativeShare };
}
