// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
	site: 'https://techblog.tai-labo.com',
	// 日英とも言語の接頭辞を付ける（/ja/blog/xxx/、/en/blog/xxx/）。トップ（/）は言語の選択ページ
	i18n: {
		locales: ['ja', 'en'],
		defaultLocale: 'ja',
		routing: {
			prefixDefaultLocale: true,
		},
	},
	integrations: [
		mdx(),
		// 日英ページの対応（hreflang）は各ページの <head> に出している。
		// sitemap の i18n オプションは「既定の言語は接頭辞なし」が前提で、/ を日本語版と誤認するので使わない
		sitemap(),
	],
	fonts: [
		{
			// 英数字は Atkinson、日本語は各 OS の標準フォントで表示する
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['Hiragino Sans', 'Noto Sans JP', 'Yu Gothic', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
