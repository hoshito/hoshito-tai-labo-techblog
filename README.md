# tai-labo Tech Blog

https://techblog.tai-labo.com のソース。[Astro](https://astro.build/) で作り、Cloudflare Workers で公開しています。

## 記事を書く

1. `src/content/blog/` に Markdown ファイルを作る（ファイル名が URL になる）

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
├── content/blog/      記事（Markdown / MDX）
├── content.config.ts  記事の frontmatter の形式
├── consts.ts          サイト名・リンク先
├── components/        ヘッダー、フッターなど
├── layouts/           記事ページのレイアウト
├── pages/             各ページ（URL と対応）
└── utils/posts.ts     公開記事の取得（下書きの除外）
wrangler.jsonc         Cloudflare Workers の設定（配信ディレクトリ、カスタムドメイン）
```

## 公開の仕組み

- Cloudflare Workers Builds が GitHub と連携しています
  - `main` への push → `npm run build` のあと `npx wrangler deploy` で本番に反映
  - それ以外のブランチ → `npx wrangler versions upload` でプレビュー URL を作成
- `techblog.tai-labo.com` は `wrangler.jsonc` の `routes` で Custom Domain として割り当てています。DNS レコードと証明書は Cloudflare が自動で作ります
