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

日英の 2 言語で公開している。URL は日英とも言語の接頭辞付き（`/ja/...`、`/en/...`）で、トップ（`/`）は言語の選択ページ。

- 記事: `src/content/blog/<ja|en>/*.md`（MDX も可）。frontmatter の形式は `src/content.config.ts` で定義している
- 言語の一覧と画面の文言: `src/i18n/ui.ts`。画面に出す文字列はページに直書きせず、ここの辞書に日英両方を足して `useTranslations()` で引く
- サイト内のリンクは `localizePath(lang, '/blog/')` で作る（言語の接頭辞を手で書かない）
- ページの中身は `src/views/` に言語共通で書き、`src/pages/ja/` と `src/pages/en/` には `lang` を渡すだけの薄いファイルを置く。ページを足すときは両方に置く
- 記事の取得は `src/utils/posts.ts`（`getPublishedPosts(lang)` は本番で `draft: true` を除外する）
- サイト名やリンク先: `src/consts.ts`
- 公開: `main` に push すると Cloudflare Workers Builds がビルドしてデプロイする。他のブランチはプレビュー URL にアップロードされる

## 記事の書き方

- 置き場所とファイル名がそのまま URL になる（`src/content/blog/ja/hello-techblog.md` → `/ja/blog/hello-techblog/`）。ファイル名は英小文字とハイフンで付ける
- 日英で同じファイル名にすると翻訳ペアになり、記事ページに言語の切り替えリンクと hreflang が付く。片方の言語だけの記事も公開できる
- frontmatter の必須項目は `title`、`description`、`pubDate`（`2026-11-29` の形式）
- 書きかけは `draft: true` にする
