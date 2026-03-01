# Ranking Maker - TODO

## Phase A: プロジェクト基盤
- [x] Step 1: Next.jsプロジェクト初期化
- [x] Step 2: 依存パッケージ追加（@dnd-kit, html-to-image）
- [x] Step 3: 型定義・定数ファイル作成

## Phase B: フォントシステム
- [x] Step 4: フォントレジストリ（14フォント静的インポート）
- [x] Step 5: layout.tsxにフォント適用 + Tailwind config拡張

## Phase C: テーマシステム
- [x] Step 6: テーマ定義（5種）

## Phase D: コアロジック
- [x] Step 7: テキストパーサー
- [x] Step 8: 状態管理（Context + useReducer + Provider）

## Phase E: エディターコンポーネント
- [x] Step 9: TitleInput + TextInput
- [x] Step 10: RankingList + SortableItem + RankingItemCard + AddItemButton
- [x] Step 11: ThemeSelector + ThemeThumbnail
- [x] Step 12: FontSelector + SizeSelector

## Phase F: プレビューシステム
- [x] Step 13: RankingPreview（実寸描画・インラインスタイル）
- [x] Step 14: PreviewFrame（CSS scale縮小表示）

## Phase G: 画像生成・シェア
- [x] Step 15: 画像生成フック（useImageGeneration）
- [x] Step 16: シェア機能（useWebShare + DownloadButton + ShareButton）

## Phase H: レイアウト組み立て
- [x] Step 17: ページレイアウト（Header, EditorPanel, PreviewPanel, ActionBar, page.tsx）

## Phase I: 仕上げ
- [x] Step 18: ビジュアルポリッシュ
- [x] Step 19: テスト（parserユニットテスト + 目視確認）
