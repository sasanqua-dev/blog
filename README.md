# Astro Starter Kit: Blog

```sh
npm create astro@latest -- --template blog
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

Features:

- ✅ Minimal styling (make it your own!)
- ✅ 100/100 Lighthouse performance
- ✅ SEO-friendly with canonical URLs and Open Graph data
- ✅ Sitemap support
- ✅ RSS Feed support
- ✅ Markdown & MDX support

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

The `src/content/` directory contains "collections" of related Markdown and MDX documents. Use `getCollection()` to retrieve posts from `src/content/blog/`, and type-check your frontmatter using an optional schema. See [Astro's Content Collections docs](https://docs.astro.build/en/guides/content-collections/) to learn more.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Check out [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Credit

This theme is based off of the lovely [Bear Blog](https://github.com/HermanMartinus/bearblog/).

## スライド（Slidev）

登壇スライドは `slides/<slug>/slides.md` に [Slidev](https://sli.dev/) で書く。

- ライブプレビュー: `npm run slides:dev -- <slug>`（slug 省略時は最後のデッキ。`PORT` でポート変更）
- ビルド: `npm run slides`（`npm run build` の prebuild でも実行され、`public/slides/<slug>/` に出力）
- テーマ: `slides/themes/sasanqua/`（枠線・表紙・自己紹介レイアウト・`CountUp` / `Confetti` コンポーネント）
- headmatter に `title` / `pubDate` が必須。`event`（発表場所）、`author`、`icon` を書くと表紙・フッターに反映される

### 要素を順番に表示する

- 箇条書きを1行ずつ: `<v-clicks>` で囲む
- 任意の要素を1つずつ: `<v-click>` で囲む（囲んだ順にクリックで表示。中身はMarkdownのまま書ける）
- 動きを足す: `CountUp`（数え上げ）/ `Confetti`（紙吹雪）を `v-if="$clicks >= n"` と組み合わせる
- 見た目の部品: `<div class="term">`（用語の強調）、`<div class="answer">`（結論）、`###`（Q付きの問いかけ）

### 注意: スライド途中の frontmatter は使わない

`---` のあとに `layout: xxx` と書く方法は、Markdownの整形ツール（保存時フォーマット等）が
`## layout: xxx` という見出しに書き換えてしまうことがあるので避ける。
自己紹介は `<ProfileCard />` だけを本文に置く（タイトルなし）（先頭の headmatter だけは frontmatter のままでよい）。

### ツイートを埋め込む

- カード表示: `<TweetCard name="…" handle="…" date="…" :likes="12" url="https://x.com/…">本文</TweetCard>`（外部通信なし。PDFでも崩れない）
- 公式の埋め込み: `<TweetEmbed id="ツイートID" />`（Slidev 組み込みの `<Tweet>` を、スライドの高さに収まるよう自動で縮小する。X公式のスクリプトを読み込むので要ネットワーク）。縦長のツイートを素の `<Tweet>` で置くとフッターに被る
