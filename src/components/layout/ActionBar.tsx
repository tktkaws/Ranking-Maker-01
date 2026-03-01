"use client";

import { useRankingStore } from "@/hooks/useRankingStore";
import { useImageGeneration } from "@/hooks/useImageGeneration";
import { useWebShare } from "@/hooks/useWebShare";
import { IMAGE_SIZES } from "@/lib/constants";
import { DownloadButton } from "@/components/share/DownloadButton";
import { ShareButton } from "@/components/share/ShareButton";
import { XShareButton } from "@/components/share/XShareButton";
import { InstagramShareButton } from "@/components/share/InstagramShareButton";

interface Props {
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export function ActionBar({ previewRef }: Props) {
  const { state } = useRankingStore();
  const sizeConfig = IMAGE_SIZES.find((s) => s.id === state.sizeId) ?? IMAGE_SIZES[0];

  const { generatePng, download, isGenerating } = useImageGeneration({
    ref: previewRef,
    width: sizeConfig.width,
    height: sizeConfig.height,
    fileName: state.title || "ranking",
  });

  const { shareImage, isSharing, canNativeShare } = useWebShare();

  const handleShare = async () => {
    const dataUrl = await generatePng();
    if (dataUrl) {
      await shareImage(dataUrl, state.title || "My Ranking");
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4 lg:p-6">
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <DownloadButton onClick={download} isGenerating={isGenerating} />
        <ShareButton
          onShare={handleShare}
          canNativeShare={canNativeShare}
          isSharing={isSharing}
        />
        <XShareButton title={state.title || "My Ranking"} />
        <InstagramShareButton onDownload={download} />
      </div>
    </div>
  );
}
