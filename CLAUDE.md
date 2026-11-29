# tai-labo-techblog

techblog.tai-labo.com のテックブログ。Astro で静的サイトを作り、Cloudflare Workers の静的アセット配信で公開している。

## 守ること

- **Astro は 7 系**（バージョンは `package.json` で固定）。AI の学習データには古い版（Content Collections の旧 API、`src/content/config.ts` など）が多く混ざっているので、書き方に迷ったら推測せず公式ドキュメントを確認する
  - 全体の索引: https://docs.astro.build/llms.txt
- Cloudflare Workers の設定は `wrangler.jsonc`。項目は `node_modules/wrangler/config-schema.json` で確認する
- 変更したら次の 2 つが通ることを確かめる

```bash
npm run check
```

```bash
npm run build
```

## 構成

- 記事: `src/content/blog/*.md`（MDX も可）。frontmatter の形式は `src/content.config.ts` で定義している
- 記事一覧の取得は `src/utils/posts.ts` の `getPublishedPosts()` を使う（本番では `draft: true` を除外する）
- サイト名やリンク先: `src/consts.ts`
- 公開: `main` に push すると Cloudflare Workers Builds がビルドしてデプロイする。他のブランチはプレビュー URL にアップロードされる

## 記事の書き方

- ファイル名がそのまま URL になる（`src/content/blog/hello-techblog.md` → `/blog/hello-techblog/`）。英小文字とハイフンで付ける
- frontmatter の必須項目は `title`、`description`、`pubDate`（`2026-11-29` の形式）
- 書きかけは `draft: true` にする
