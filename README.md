# tai-labo Tech Blog

https://techblog.tai-labo.com のソース。[Astro](https://astro.build/) で作り、Cloudflare Workers で公開しています。

日本語と英語の 2 言語で公開しています。

| URL | 内容 |
|---|---|
| `/` | 言語の選択ページ |
| `/ja/`、`/ja/blog/xxx/` | 日本語のトップ、記事 |
| `/en/`、`/en/blog/xxx/` | 英語のトップ、記事 |

## 記事を書く

1. 日本語は `src/content/blog/ja/`、英語は `src/content/blog/en/` に Markdown ファイルを作る
   - ファイル名が URL になる（`ja/my-post.md` → `/ja/blog/my-post/`）
   - 日英で同じファイル名にすると翻訳ペアになり、記事ページに言語の切り替えリンクが出る
   - 片方の言語だけでも公開できる

   ```markdown
   ---
   title: '記事のタイトル'
   description: '一覧や SNS に出る説明文'
   pubDate: '2026-11-29'
   draft: true
   ---

   本文
   ```

2. 手元で確認する（下書きも表示される）

   ```bash
   npm run dev
   ```

3. 書き終えたら `draft: true` を消して `main` に push する

ブランチを切って push すると、Cloudflare がプレビュー URL を作ります。公開前の確認に使えます。

## コマンド

| コマンド | 内容 |
|---|---|
| `npm install` | 依存関係をインストール |
| `npm run dev` | 開発サーバーを起動（http://localhost:4321） |
| `npm run check` | 型と frontmatter をチェック |
| `npm run build` | `dist/` に本番用ファイルを出力 |
| `npm run preview` | ビルドして Workers の環境で表示を確認 |
| `npm run deploy` | 手元から Cloudflare にデプロイ（通常は push で自動デプロイ） |

## 構成

```
src/
├── content/blog/ja/   日本語の記事（Markdown / MDX）
├── content/blog/en/   英語の記事
├── content.config.ts  記事の frontmatter の形式
├── i18n/ui.ts         言語の一覧、画面の文言（日英）、URL の組み立て
├── consts.ts          サイト名・リンク先
├── components/        ヘッダー、フッターなど
├── layouts/           共通レイアウト、記事ページのレイアウト
├── views/             各ページの中身（言語共通）
├── pages/             URL と対応するファイル。ja/ と en/ は views/ を呼ぶだけ
└── utils/             記事の取得（下書きの除外、翻訳ペアの判定）、RSS
wrangler.jsonc         Cloudflare Workers の設定（配信ディレクトリ、カスタムドメイン）
```

## 公開の仕組み

- Cloudflare Workers Builds が GitHub と連携しています
  - `main` への push → `npm run build` のあと `npx wrangler deploy` で本番に反映
  - それ以外のブランチ → `npx wrangler versions upload` でプレビュー URL を作成
- `techblog.tai-labo.com` は `wrangler.jsonc` の `routes` で Custom Domain として割り当てています。DNS レコードと証明書は Cloudflare が自動で作ります
