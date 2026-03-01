import { describe, it, expect } from "vitest";
import { parseTextToItems } from "../parser";

describe("parseTextToItems", () => {
  it("改行区切りでパースする", () => {
    const result = parseTextToItems("A\nB\nC");
    expect(result).toHaveLength(3);
    expect(result.map((r) => r.text)).toEqual(["A", "B", "C"]);
  });

  it("空行をスキップする", () => {
    const result = parseTextToItems("A\n\nB\n\n\nC");
    expect(result).toHaveLength(3);
    expect(result.map((r) => r.text)).toEqual(["A", "B", "C"]);
  });

  it("先頭の番号を除去する（ドット）", () => {
    const result = parseTextToItems("1. First\n2. Second\n3. Third");
    expect(result.map((r) => r.text)).toEqual(["First", "Second", "Third"]);
  });

  it("先頭の番号を除去する（括弧）", () => {
    const result = parseTextToItems("1) First\n2) Second");
    expect(result.map((r) => r.text)).toEqual(["First", "Second"]);
  });

  it("先頭の記号を除去する（ハイフン・アスタリスク・中黒）", () => {
    const result = parseTextToItems("- A\n* B\n・C");
    expect(result.map((r) => r.text)).toEqual(["A", "B", "C"]);
  });

  it("最大5件に制限する", () => {
    const result = parseTextToItems("1\n2\n3\n4\n5\n6\n7");
    expect(result).toHaveLength(5);
  });

  it("空文字列は空配列を返す", () => {
    expect(parseTextToItems("")).toHaveLength(0);
  });

  it("空白のみの行はスキップする", () => {
    const result = parseTextToItems("A\n   \nB");
    expect(result).toHaveLength(2);
  });

  it("各項目にユニークなIDが振られる", () => {
    const result = parseTextToItems("A\nB\nC");
    const ids = result.map((r) => r.id);
    expect(new Set(ids).size).toBe(3);
  });

  it("日本語テキストを正しくパースする", () => {
    const result = parseTextToItems("1. 鬼滅の刃\n2. 進撃の巨人\n3. ワンピース");
    expect(result.map((r) => r.text)).toEqual(["鬼滅の刃", "進撃の巨人", "ワンピース"]);
  });
});
