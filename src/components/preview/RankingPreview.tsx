"use client";

import { forwardRef } from "react";
import { RankingState, ThemeDecoration } from "@/types";
import { getThemeById } from "@/lib/themes";
import { getFontById } from "@/lib/fonts";
import { IMAGE_SIZES } from "@/lib/constants";

interface Props {
  state: RankingState;
}

export const RankingPreview = forwardRef<HTMLDivElement, Props>(
  function RankingPreview({ state }, ref) {
    const theme = getThemeById(state.themeId);
    const titleFont = getFontById(state.titleFontId);
    const itemFont = getFontById(state.itemFontId);
    const sizeConfig = IMAGE_SIZES.find((s) => s.id === state.sizeId) ?? IMAGE_SIZES[0];

    const isStory = state.sizeId === "story";

    return (
      <div
        ref={ref}
        style={{
          width: sizeConfig.width,
          height: sizeConfig.height,
          background: theme.background,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorations */}
        {theme.decorations?.map((dec, i) => (
          <DecorationElement key={i} decoration={dec} />
        ))}

        {/* Content container */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            padding: isStory ? "120px 60px" : "80px 60px",
          }}
        >
          {/* Title */}
          <div
            style={{
              fontFamily: titleFont?.cssVariable ?? "sans-serif",
              fontSize: isStory ? 64 : 56,
              fontWeight: 700,
              color: theme.textColor,
              textAlign: "center",
              marginBottom: isStory ? 80 : 60,
              lineHeight: 1.2,
              wordBreak: "break-word",
            }}
          >
            {state.title || "My Top 5"}
          </div>

          {/* Ranking items */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: isStory ? 36 : 28,
            }}
          >
            {state.items.map((item, index) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "16px 24px",
                  borderRadius: 16,
                  backgroundColor: `${theme.textColor}0D`,
                }}
              >
                <span
                  style={{
                    fontFamily: titleFont?.cssVariable ?? "sans-serif",
                    fontSize: isStory ? 56 : 48,
                    fontWeight: 700,
                    color: theme.rankNumberColor,
                    lineHeight: 1,
                    minWidth: isStory ? 70 : 60,
                    textAlign: "center",
                  }}
                >
                  {index + 1}
                </span>
                <span
                  style={{
                    fontFamily: itemFont?.cssVariable ?? "sans-serif",
                    fontSize: isStory ? 36 : 30,
                    fontWeight: 400,
                    color: theme.textColor,
                    lineHeight: 1.4,
                    flex: 1,
                    wordBreak: "break-word",
                  }}
                >
                  {item.text || `Item ${index + 1}`}
                </span>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {state.items.length === 0 && (
            <div
              style={{
                color: `${theme.textColor}66`,
                fontSize: 28,
                textAlign: "center",
              }}
            >
              ランキング項目を追加してください
            </div>
          )}

          {/* Footer */}
          <div
            style={{
              position: "absolute",
              bottom: isStory ? 60 : 40,
              left: 0,
              right: 0,
              textAlign: "center",
              fontSize: 18,
              color: `${theme.textColor}66`,
              fontFamily: itemFont?.cssVariable ?? "sans-serif",
            }}
          >
            Ranking Maker
          </div>
        </div>
      </div>
    );
  }
);

function DecorationElement({ decoration }: { decoration: ThemeDecoration }) {
  const positionStyles = parsePositionString(decoration.position);

  if (decoration.type === "circle") {
    return (
      <div
        style={{
          position: "absolute",
          ...positionStyles,
          width: decoration.size ?? "200px",
          height: decoration.size ?? "200px",
          borderRadius: "50%",
          backgroundColor: decoration.color,
          opacity: decoration.opacity,
        }}
      />
    );
  }

  if (decoration.type === "line") {
    return (
      <div
        style={{
          position: "absolute",
          ...positionStyles,
          backgroundColor: decoration.color,
          opacity: decoration.opacity,
        }}
      />
    );
  }

  if (decoration.type === "grid") {
    return (
      <div
        style={{
          position: "absolute",
          ...positionStyles,
          opacity: decoration.opacity,
          backgroundImage: `
            linear-gradient(${decoration.color} 1px, transparent 1px),
            linear-gradient(90deg, ${decoration.color} 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
    );
  }

  return null;
}

function parsePositionString(position: string): Record<string, string> {
  const styles: Record<string, string> = {};
  position.split(";").forEach((part) => {
    const [key, value] = part.split(":").map((s) => s.trim());
    if (key && value) {
      styles[key] = value;
    }
  });
  return styles;
}
