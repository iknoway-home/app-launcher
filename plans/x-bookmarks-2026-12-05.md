# Xブックマーク参考まとめ — app-launcher (Orbit) 向け

- **収集日**: 2026-12-05
- **送付元**: `twitter-bookmarks-downloader`（マイTL ローカルアーカイブ）
- **収録件数**: 7件
- **扱い**: 他リポからの一次情報インボックス（本ファイルは調査・検討の材料置き場であり、設計反映・実装は今後判断する）

ランチャーUX（Raycast / Win11検索置換）、URLパラメータでのAIチャット即起動、Rust UI（GPUI）やビルド高速化に関する参照まとめです。

## 一覧（クイックインデックス）

| # | タイトル | 分類 | 有益度 | 投稿者 | 投稿日 | 元投稿 |
|---:|---|---|---|---|---|---|
| 1 | Raycastでアプリ切替疲れを解消 | ツール | ★★ | @hituji_1234 | 2026-05-22 | [X](https://x.com/hituji_1234/status/2057747511436247259) |
| 2 | Windows11の検索・スタートを置換するツール | ツール | ★★ | @RatFlat | 2026-03-31 | [X](https://x.com/RatFlat/status/2038794861542015067) |
| 3 | URLパラメータでAIチャットにプロンプトを渡す | ノウハウ | ★★★ | @seltzer | 2026-08-15 | [X](https://x.com/seltzer/status/2088541705855238444) |
| 4 | DiscordがRust+GPUIで全面刷新 | ニュース | ★★ | @Reeshasx | 2026-11-06 | [X](https://x.com/Reeshasx/status/2118541926664122866) |
| 5 | RustとGPUIで作る軽量なLogi代替OpenLogi | ツール | ★★ | @AprilNEA | 2026-05-29 | [X](https://x.com/AprilNEA/status/2060337015267434858) |
| 6 | Rustビルドを40分から20秒に短縮 | ノウハウ | ★★ | @namnium_01 | 2026-11-30 | [X](https://x.com/namnium_01/status/2127541307484831845) |
| 7 | Codexのデスクトップペット機能 | ツール | ★★ | @tegnike | 2026-05-01 | [X](https://x.com/tegnike/status/2050296480565473769) |

## ランチャーUX・起動連携・Rust開発Tips (7件)

### Raycastでアプリ切替疲れを解消
- **出典**: @hituji_1234 (ひつじ@書籍『ClaudeCode徹底活用術』8/7発売) | 2026-05-22 | ツール | ★★ | ジャンル: AI・ツール, ガジェット・PC | ID: `2057747511436247259` | [Xで元投稿を開く](https://x.com/hituji_1234/status/2057747511436247259)
- **要点**: AI作業でのアプリ切替疲れを減らすRaycast活用記事
- **キーワード**: Raycast, Claude Code, Codex
- **外部リンク・参照先**:
  - https://note.com/hituji1234/n/n858c259030dd

> AI時代のあるある
>
> 「ClaudeCode→Finder→ChatGPT画像生成→ClaudeCode→Codex→ブラウザ…」
>
> みたいにアプリ切替が多すぎて集中力を削がれる問題の解決策を書きました
> https://note.com/hituji1234/n/n858c259030dd

### Windows11の検索・スタートを置換するツール
- **出典**: @RatFlat (黒ラット （崩）) | 2026-03-31 | ツール | ★★ | ジャンル: ガジェット・PC | ID: `2038794861542015067` | [Xで元投稿を開く](https://x.com/RatFlat/status/2038794861542015067)
- **要点**: 標準検索の代わりになる便利ツールの紹介。ツール名は本文から読み取れず画像頼み。
- **キーワード**: Windows 11, スタートメニュー, Windows Search

> おい　マイクロソフト
> ふざけんなよ
>
> Windows11にこんなツールあるならもっと宣伝してくれよ…
> 何だよこれ… 神じゃねーか
>
> 使いこなせば作業効率めっちゃ上がりそう。少なくとも標準のスタートメニューとWindowsSeachからはオサラバです https://x.com/RatFlat/status/2038794861542015067/photo/1

### URLパラメータでAIチャットにプロンプトを渡す
- **出典**: @seltzer (たにぐち まこと／ちゃんとWeb withAI) | 2026-08-15 | ノウハウ | ★★★ | ジャンル: AI・ツール | ID: `2088541705855238444` | [Xで元投稿を開く](https://x.com/seltzer/status/2088541705855238444)
- **要点**: ChatGPT・Claude・Perplexityのurlにプロンプトを渡して起動する方法。API不要で使える。
- **キーワード**: ChatGPT, Claude, Perplexity
- **外部リンク・参照先**:
  - https://chatgpt.com/?prompt=
  - https://claude.ai/new?q=
  - https://www.perplexity.ai/search/?q=

> これすごい、てっきりAPIとつなぐしかないと思っていたが、URLにパラメーターをつけるとプロンプトが入った状態で、自分のチャットAIを起動できるんだ。
>
> ChatGPT
> https://chatgpt.com/?prompt=
>
> Claude
> https://claude.ai/new?q=
>
> Perplexisity
> https://www.perplexity.ai/search/?q=
>
> Geminiにはない？　これは活用範囲広がりそうだなー。

> **引用元 @marikkadayo (まりっか | 非エンジニアのAI活用法)** — [引用元ツイートを開く](https://x.com/marikkadayo/status/2088094459988955431)
>
> 普段使ってるAIに相談できる機能つけたらAI経由の流入増えていい感じ https://x.com/marikkadayo/status/2088094459988955431/photo/1

### DiscordがRust+GPUIで全面刷新
- **出典**: @Reeshasx (Reesha) | 2026-11-06 | ニュース | ★★ | ジャンル: ガジェット・PC, 開発・技術 | ID: `2118541926664122866` | [Xで元投稿を開く](https://x.com/Reeshasx/status/2118541926664122866)
- **要点**: 引用元はElectron廃止・Rust製新クライアントの発表で、メモリ削減の数値が示されている。親投稿の自作クライアント紹介は付随情報。
- **キーワード**: Discord, Rust, GPUI
- **外部リンク・参照先**:
  - [larperCord: a native Discord client whose whole UI is one file](https://rshacudevidro.github.io/larperCord/): Unofficial native Discord client in Zig. About 130 MB of RAM with a real account, 0% CPU at idle, and a whole interface described by hot-rel…
  - [RshaCuDeVidro/larperCord — ★309 / Zig](https://github.com/RshaCuDeVidro/larperCord): A native Discord client of about 100~ MB RAM, whose entire interface is a theme file.

> calma, o discord feito em rust vai usar 300mb de RAM?KKKKKKKKKKKKKK
>
> GUYS 😭😭😭
> BOM DIA GUYS😭
> meudeus
>
> fiz um client novo pra o discord chamado LarperCord:
>
> -ele usa 90mb de RAM(com minha conta);
> -gasta no idle 0% da cpu(zero porcento);
> -tem plugins; 
> -temas extremamente (MUITO MESMO) customizaveis;
> -com 0 telemetria;
> -diagnostico de codigo com lint igual vscode;
> -e o binario pesa 6.34mb (antigamente pesava six seven mb e essa ia ser a piada incrivel do post)
>
> fodase
>
> ah, ele abre em 2 segundos(ainda to na memoria RAM ddr3)
>
> link do site: https://rshacudevidro.github.io/larperCord/
> source code: https://github.com/RshaCuDeVidro/larperCord

> **引用元 @WumpusCentral (Wumpus Central)** — [引用元ツイートを開く](https://x.com/WumpusCentral/status/2118106749446103371)
>
> Discord is rebuilding its apps from scratch in Rust!
>
> Discord CTO Stanislav Vishnevskiy confirmed they are ditching Electron and React Native. The new client is fully written in Rust and uses GPUI for rendering.
>
> Early preview show massive performance gains:
> - RAM usage dropped to ~290 MB (down from ~2 GB)
> - Single, lightweight process instead of endless Chromium helpers

### RustとGPUIで作る軽量なLogi代替OpenLogi
- **出典**: @AprilNEA (AprilNEA) | 2026-05-29 | ツール | ★★ | ジャンル: Rust・開発, ガジェット・PC | ID: `2060337015267434858` | [Xで元投稿を開く](https://x.com/AprilNEA/status/2060337015267434858)
- **要点**: 重いLogi Options+の代わりに、Rust製の軽量マウス設定ツールを開発。
- **キーワード**: Rust, GPUI, Logi Options+

> 换了电脑之后不想再装巨大臃肿的 Logi Options+ 了，用 Rust(GPUI) 搓一个超轻量级 OpenLogi 接管下 HID++ https://x.com/AprilNEA/status/2060337015267434858/photo/1

### Rustビルドを40分から20秒に短縮
- **出典**: @namnium_01 (ニウム (나무늄)) | 2026-11-30 | ノウハウ | ★★ | ジャンル: Rust・開発 | ID: `2127541307484831845` | [Xで元投稿を開く](https://x.com/namnium_01/status/2127541307484831845)
- **要点**: Rustのプロジェクトで書き方を変えてビルド時間を大幅短縮した事例の画像。
- **キーワード**: Rust, cargo

> Rustのプロジェクトで書き方一つで40分のビルドが20秒になったらしく爆笑してる https://x.com/namnium_01/status/2127541307484831845/photo/1

### Codexのデスクトップペット機能
- **出典**: @tegnike (ニケちゃん) | 2026-05-01 | ツール | ★★ | ジャンル: AI・ツール, ガジェット・PC | ID: `2050296480565473769` | [Xで元投稿を開く](https://x.com/tegnike/status/2050296480565473769)
- **要点**: Codexでペットを配置し、タスク進捗を表示させる使い方の紹介。キャラ画像の作成もCodexで行える。
- **キーワード**: Codex, デスクトップマスコット, /pet

> ただのデスクトップマスコットなら要らないかなと思ったけど、なんかCodexのタスク進捗情報とか教えてくれるっぽいので作った
>
> これ用の画像作成とかもCodexが一からやってくれるので作りたい方は引用のスレッドをチェック！！ https://x.com/tegnike/status/2050296480565473769/photo/1

> **引用元 @schroneko (ぬこぬこ / NUKO 🇯🇵)** — [引用元ツイートを開く](https://x.com/schroneko/status/2050280687819960476)
>
> Codex App でペットを飼える機能が追加された！
>
> あらゆるアプリの上で自分の好きなキャラクターをデスクトップマスコットとして配置できる
>
> /pet で呼び出して、右クリックか再度 /pet でハウス https://x.com/nukonuko/status/2050280687819960476/video/1
