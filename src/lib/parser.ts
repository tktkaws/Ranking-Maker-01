import { RankingItem } from "@/types";
import { MAX_RANKING_ITEMS } from "./constants";

/**
 * テキストを改行で分割し、ランキング項目に変換する
 * - 空行をスキップ
 * - 先頭の番号・記号（1. / ・ / - / * / # 等）を除去
 * - 最大 MAX_RANKING_ITEMS 件
 */
export function parseTextToItems(text: string): RankingItem[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => stripLeadingMarker(line))
    .filter((line) => line.length > 0)
    .slice(0, MAX_RANKING_ITEMS)
    .map((text) => ({
      id: crypto.randomUUID(),
      text,
    }));
}

/**
 * 先頭の番号・記号を除去する
 * 対応パターン:
 *   "1. テキスト" → "テキスト"
 *   "1) テキスト" → "テキスト"
 *   "- テキスト"  → "テキスト"
 *   "・テキスト"  → "テキスト"
 *   "* テキスト"  → "テキスト"
 *   "# テキスト"  → "テキスト"
 */
function stripLeadingMarker(line: string): string {
  return line
    .replace(/^\d+[.)]\s*/, "")
    .replace(/^[-*#・]\s*/, "")
    .trim();
}
