// 言語の一覧と、画面に出る文言の辞書。
// 言語を足すときは astro.config.mjs の i18n.locales と、src/content/blog/<言語>/ も合わせて足す。

export const LANGS = ['ja', 'en'] as const;
export type Lang = (typeof LANGS)[number];
/** 日本語・英語のどちらでもない読者に案内する言語（hreflang="x-default"） */
export const X_DEFAULT_LANG: Lang = 'en';

/** 各言語の表示名（言語切り替えリンクに使う） */
export const LANG_LABELS: Record<Lang, string> = {
	ja: '日本語',
	en: 'English',
};

/** 日付の表示や og:locale に使うロケール */
export const LOCALES: Record<Lang, { date: string; og: string }> = {
	ja: { date: 'ja-JP', og: 'ja_JP' },
	en: { date: 'en-US', og: 'en_US' },
};

const ui = {
	ja: {
		'site.description': 'tai-labo の技術ブログ。開発で学んだことや試したことを書いていきます。',
		'nav.home': 'ホーム',
		'nav.blog': '記事一覧',
		'nav.about': 'About',
		'home.recent': '新着記事',
		'home.empty': 'まだ記事はありません。',
		'home.more': '記事一覧へ →',
		'blog.title': '記事一覧',
		'post.updated': '更新',
		'post.draft': '下書き（本番には表示されません）',
		'post.draftShort': '（下書き）',
		'about.description': 'tai-labo Tech Blog について',
		'about.body': 'このブログは tai-labo の技術ブログです。開発で学んだことや試したことを書いていきます。',
	},
	en: {
		'site.description': 'The tech blog of tai-labo. Notes on what I learn and try while building things.',
		'nav.home': 'Home',
		'nav.blog': 'Posts',
		'nav.about': 'About',
		'home.recent': 'Recent posts',
		'home.empty': 'No posts yet.',
		'home.more': 'All posts →',
		'blog.title': 'All posts',
		'post.updated': 'Updated',
		'post.draft': 'Draft (not shown in production)',
		'post.draftShort': ' (draft)',
		'about.description': 'About tai-labo Tech Blog',
		'about.body': 'This is the tech blog of tai-labo. I write about what I learn and try while building things.',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['ja'];

/** 指定した言語の文言を引く関数を返す */
export function useTranslations(lang: Lang) {
	return (key: UIKey): string => ui[lang][key];
}

/**
 * 言語に合わせてサイト内のパスを作る。
 * localizePath('ja', '/blog/') → '/ja/blog/'、localizePath('en', '/') → '/en/'
 */
export function localizePath(lang: Lang, path: string): string {
	const normalized = path.startsWith('/') ? path : `/${path}`;
	return normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
}

export function isLang(value: string): value is Lang {
	return (LANGS as readonly string[]).includes(value);
}

/** ページごとの各言語版の URL（パス）。翻訳がない言語は入れない */
export type Alternates = Partial<Record<Lang, string>>;

/** どの言語でも同じ構成のページ（トップ、記事一覧など）の各言語版のパス */
export function alternatesFor(path: string): Alternates {
	return Object.fromEntries(LANGS.map((lang) => [lang, localizePath(lang, path)]));
}
