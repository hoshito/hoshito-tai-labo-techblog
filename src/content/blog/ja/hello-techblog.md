---
title: 'テックブログを始めました'
description: 'tai-labo のテックブログを Astro と Cloudflare Workers で立ち上げました。構成を選んだ理由をまとめます。'
pubDate: '2026-11-29'
draft: true
---

<!-- TODO: 公開前に自分の言葉で書き直し、draft: true を消す -->

tai-labo のテックブログを立ち上げました。開発で学んだことや試したことを、ここに書いていきます。

## 構成

- **サイトジェネレーター**: [Astro](https://astro.build/)
- **公開先**: Cloudflare Workers（静的アセット配信）
- **ドメイン**: `techblog.tai-labo.com`

記事は Markdown で書き、GitHub に push すると Cloudflare が自動でビルドして公開します。

```ts
// 記事の先頭情報は型でチェックされる
const blog = defineCollection({
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
	}),
});
```

## この構成にした理由

1. 本体サイト（[www.tai-labo.com](https://www.tai-labo.com/)）も Cloudflare Workers なので、管理を揃えられる
2. Astro は TypeScript で書けるので、AI と一緒に作り込みやすい
3. 記事の形式を型でチェックできるので、書き間違いがビルド時にわかる
