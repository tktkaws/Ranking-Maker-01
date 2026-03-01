# Ranking Maker - 実装計画

## Context
テキストを貼り付けてランキングを作成し、テーマ・フォントを選んで画像化してSNSにシェアするWebアプリのMVP実装。SPEC.md に基づく。

---

## 技術選定

| カテゴリ | 採用 | 理由 |
|---------|------|------|
| フレームワーク | Next.js (App Router) + TypeScript | 確定済み |
| スタイリング | Tailwind CSS | 確定済み |
| D&D | @dnd-kit | 軽量・モダン・アクセシビリティ対応 |
| 画像生成 | html-to-image | TypeScript対応、軽量 |
| フォント | next/font/google（14種を静的インポート） | セルフホスト・FOUT無し・html-to-imageと相性良い |
| 状態管理 | React Context + useReducer | 単一ページアプリに十分。追加依存なし |
| ID生成 | crypto.randomUUID() | 追加依存なし |
| Supabase | 接続設定のみ（MVP未使用） | 将来の認証・保存に備える |

---

## ディレクトリ構成

```
src/
├── app/
│   ├── layout.tsx          # 全フォントをCSS変数として読み込み
│   ├── page.tsx            # メインページ（Server Component shell）
│   ├── globals.css         # Tailwind + CSS変数
│   └── providers.tsx       # RankingProvider（Client Component）
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── EditorPanel.tsx
│   │   ├── PreviewPanel.tsx
│   │   └── ActionBar.tsx
│   ├── editor/
│   │   ├── TextInput.tsx
│   │   ├── RankingList.tsx
│   │   ├── SortableItem.tsx
│   │   ├── RankingItemCard.tsx
│   │   ├── AddItemButton.tsx
│   │   └── TitleInput.tsx
│   ├── settings/
│   │   ├── ThemeSelector.tsx
│   │   ├── ThemeThumbnail.tsx
│   │   ├── FontSelector.tsx
│   │   └── SizeSelector.tsx
│   ├── preview/
│   │   ├── RankingPreview.tsx    # 画像キャプチャ対象（実寸描画）
│   │   └── PreviewFrame.tsx      # CSS scale()でサイドバーに収める
│   └── share/
│       ├── DownloadButton.tsx
│       └── ShareButton.tsx
├── hooks/
│   ├── useRankingStore.ts       # Context + useReducer
│   ├── useImageGeneration.ts    # html-to-image ロジック
│   └── useWebShare.ts           # Web Share API + フォールバック
├── lib/
│   ├── parser.ts                # テキストパースロジック
│   ├── fonts.ts                 # 14フォントの静的インポート + レジストリ
│   ├── themes.ts                # テーマ定義（5種）
│   └── constants.ts             # 定数（MAX_ITEMS, IMAGE_SIZES等）
└── types/
    └── index.ts                 # 全型定義
```

---

## 実装ステップ（19ステップ）

### Phase A: プロジェクト基盤 (Step 1-3)

**Step 1: Next.jsプロジェクト初期化**
- `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir`
- 動作確認: `npm run dev`

**Step 2: 依存パッケージ追加**
- `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities html-to-image`

**Step 3: 型定義・定数**
- `src/types/index.ts` - RankingItem, ThemeDefinition, FontOption, ImageSize, RankingState
- `src/lib/constants.ts` - MAX_RANKING_ITEMS=5, IMAGE_SIZES, APP_NAME

### Phase B: フォントシステム (Step 4-5)

**Step 4: フォントレジストリ** (`src/lib/fonts.ts`)
- `next/font/google` で14フォントを全て静的インポート
- 各フォントに CSS 変数 (`--font-xxx`) を割り当て
- `FONT_REGISTRY: FontOption[]` でID・名前・カテゴリを管理
- 日本語6種: Noto Sans JP, Noto Serif JP, M PLUS Rounded 1c, Zen Maru Gothic, Kosugi Maru, Sawarabi Gothic
- 英語8種: Inter, Poppins, Playfair Display, Space Grotesk, Righteous, Pacifico, Bebas Neue, Oswald

**Step 5: layout.tsxにフォント適用**
- `<html className={全フォントのCSS変数クラス}>` として適用
- Tailwind configにも `fontFamily` を拡張

### Phase C: テーマシステム (Step 6)

**Step 6: テーマ定義** (`src/lib/themes.ts`)
- 5テーマを静的配列で定義
  1. Gradient Pop（紫→ピンク→オレンジ）
  2. Dark Neon（ダーク+ネオン）
  3. Minimal White（白背景+タイポグラフィ）
  4. Retro Wave（シンセウェーブ）
  5. Nature Warm（アース系暖色）
- 各テーマ: background, textColor, accentColor, rankNumberColor, defaultTitleFont, defaultItemFont, decorations

### Phase D: コアロジック (Step 7-8)

**Step 7: テキストパーサー** (`src/lib/parser.ts`)
- 改行分割 → 空行除去 → 先頭番号/記号除去 → 最大5件

**Step 8: 状態管理** (`src/hooks/useRankingStore.ts` + `src/app/providers.tsx`)
- Context + useReducer
- アクション: SET_TITLE, PARSE_TEXT, ADD_ITEM, REMOVE_ITEM, UPDATE_ITEM_TEXT, REORDER_ITEMS, SET_THEME, SET_TITLE_FONT, SET_ITEM_FONT, SET_SIZE

### Phase E: エディターコンポーネント (Step 9-12) ※並行可能

**Step 9:** TitleInput + TextInput（タイトル入力 + テキスト貼り付け＆パース）
**Step 10:** RankingList + SortableItem + RankingItemCard（D&Dリスト）
**Step 11:** ThemeSelector + ThemeThumbnail（テーマ選択グリッド）
**Step 12:** FontSelector + SizeSelector（フォント・サイズ選択）

### Phase F: プレビューシステム (Step 13-14)

**Step 13: RankingPreview**
- 実寸（1080x1920 or 1080x1350）でDOM描画
- **インラインスタイル**で描画（html-to-imageの信頼性確保のため）
- テーマの背景・色・装飾を適用
- フォントはCSS変数で適用

**Step 14: PreviewFrame**
- CSS `transform: scale()` でサイドバーに収める
- ResizeObserverでコンテナサイズに合わせてスケール計算

### Phase G: 画像生成・シェア (Step 15-16)

**Step 15: 画像生成フック** (`useImageGeneration`)
- `toPng(ref, { width, height, pixelRatio: 1, cacheBust: true })`
- Safari対策: toPngを2回呼び（1回目は破棄）
- ダウンロード: `<a download>` リンクを動的生成

**Step 16: シェア機能** (`useWebShare`)
- Web Share API対応 → ネイティブ共有シート（画像ファイル付き）
- 非対応 → ダウンロード + X/Instagramへのリンクボタン

### Phase H: レイアウト組み立て (Step 17)

**Step 17: ページレイアウト**
- Desktop: 2カラムGrid（左:エディター / 右:プレビューsticky）
- Mobile: 縦積み（エディター → プレビュー → アクションバーsticky bottom）

### Phase I: 仕上げ (Step 18-19)

**Step 18:** ビジュアルポリッシュ（ホバー、アニメーション、ローディング状態、空状態）
**Step 19:** テスト（parserのユニットテスト + 各テーマ×各サイズの目視確認）

---

## 依存関係

```
Step 1 → Step 2 → Step 3
                    ├── Step 4 → Step 5
                    ├── Step 6
                    └── Step 7
                         └── Step 8
                              ├── Step 9  ┐
                              ├── Step 10 │ 並行可能
                              ├── Step 11 │
                              └── Step 12 ┘
                                   └── Step 13 → Step 14 → Step 15 → Step 16 → Step 17 → Step 18 → Step 19
```

---

## 重要な設計判断

1. **プレビューは実寸描画 + CSS scaleで縮小表示**: html-to-imageの出力品質を保証
2. **プレビュー内はインラインスタイル**: Tailwindクラスだとhtml-to-imageでキャプチャ漏れの可能性
3. **フォントは全て静的プリロード**: next/fontのセルフホスティングでFOUT回避、画像生成時にフォント欠けなし
4. **テーマはTypeScript配列**: DB不要、型安全、追加が容易

---

## 検証方法

1. `npm run dev` でローカル起動、各機能を手動確認
2. テキストパーサーのユニットテスト（Vitest）
3. 各テーマ × 各サイズ（5×2=10パターン）で画像生成を目視確認
4. モバイル実機（iOS Safari, Android Chrome）でD&D・シェア確認
5. Lighthouseでパフォーマンス90+を目標
