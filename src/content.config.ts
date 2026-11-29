import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// src/content/blog/ にある Markdown と MDX を記事として読み込む
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// 記事の先頭情報（frontmatter）の形式。合わないとビルドが失敗する
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// 文字列を Date に変換する（例: 2026-11-29）
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// true にすると本番には出さない（npm run dev では表示される）
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
