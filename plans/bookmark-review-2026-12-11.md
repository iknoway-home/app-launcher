# キーボード起動の精査と改良

確認日：2026-12-11（残6件を 2026-12-13 に精査完了）。

## [部分採用・昇華] 切り替えを短くし、誤起動を防ぐ

投稿 `2057747511436247259` の[Raycast紹介記事](https://note.com/hituji1234/n/n858c259030dd)は公開部分を取得した。
アプリ間の往復による負担という問題提起を採用する。有料部分は未取得であり「10分で設定」「超時短」という効果は検証していない。

Orbitはすでにキーボード検索・起動を持っているため、別のランチャーや常駐依存を追加する必要はない。
一方、既存ショートカットは日本語の変換確定Enterでも起動し、長押しで同じ起動を繰り返す可能性があった。
`src/App.tsx` でIME変換中のキーを処理対象外にし、Enter・数字キーの自動反復で追加起動しないようにした。
根拠は[MDNのIMEイベントの説明](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event)と[repeatの仕様](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/repeat)。

確認する動線：日本語候補選択・変換確定で起動しない／確定後の新しいEnterは一度起動する／長押しで連続起動しない／矢印の長押し移動は維持する。
実OSでの起動確認とIME実機確認は未実施。ビルド結果は共有進捗ログに記録する。

## [採用・実装済] URL パラメータによる AI チャット即時起動（#3 / 2088541705855238444）

確認日：2026-12-13。投稿 `2088541705855238444` の [URL パラメータ紹介](https://x.com/seltzer/status/2088541705855238444) を採用し、API キー不要で Web チャットへプロンプトを渡して開ける形へ統合した。

- **実装範囲**:
  - `src/lib/launchUrl.ts`: `{query}` プレースホルダー（および末尾 `=` + `args`）の `encodeURIComponent` 展開と、`ChatGPT` (`https://chatgpt.com/?prompt={query}`), `Claude` (`https://claude.ai/new?q={query}`), `Perplexity` (`https://www.perplexity.ai/search/?q={query}`) のテンプレート定数。
  - `src/lib/tauri.ts`: `launchPath` から URL 展開を利用（Rust バックエンド変更なし）。
  - `src/App.tsx`: `AddModal` にワンクリック入力チップと `AI` グループを追加し、`{query}` を含むアイテム単体起動時に `PromptModal`（Enter で起動・Shift+Enter で改行・IME 変換中ガード・空送信可）を開くようにした。一括キュー実行はモーダルを挟まず既定の `args` を適用する。
- **確認・制約**:
  - `launchUrl.ts` の単体検証（Node での 12 チェック）と `npm run build` / `ai-docs-check.sh --check` で通過を確認。Windows 環境での `npm run check:desktop` は本変更とは無関係な既存の `src-tauri/icons/icon.ico` 不在により `tauri-build` 段階で失敗するため、Rust 側は未変更のまま Linux CI（`.github/workflows/ci.yml`）に確認を委ねている（外部 Web サービス側のクエリ仕様変更時はユーザー側で登録 URL を書き換えて対処する構造とした）。

## 残 5 件の精査結果（2026-12-13）

| # | タイトル (ID) | 判定 | 理由 |
|---:|---|---|---|
| 2 | Windows11の検索・スタートを置換するツール (`2038794861542015067`) | `[保留]` | 本文中にツール名・URL の記載がなく画像参照のみのため、現時点では採用判断できない。 |
| 4 | DiscordがRust+GPUIで全面刷新 (`2118541926664122866`) | `[参考・見送り]` | ランチャー自体は Tauri v2 + React の軽量構成で動作しており、GPUI へ全面書き換えする投資対効果が低いため見送り。 |
| 5 | RustとGPUIで作る軽量なLogi代替OpenLogi (`2060337015267434858`) | `[参考・見送り]` | マウス設定専用ツールであり Orbit（アプリ・URL ランチャー）のスコープ外のため見送り。 |
| 6 | Rustビルドを40分から20秒に短縮 (`2127541307484831845`) | `[保留・根拠未確認]` | 画像投稿のみで具体手法や Orbit（`src-tauri` 単体）への適用可否が未確認のため採否保留。 |
| 7 | Codexのデスクトップペット機能 (`2050296480565473769`) | `[スコープ外・見送り]` | 画面常駐マスコット機能はランチャーの本質と異なり UI ノイズが増えるため見送り。 |
