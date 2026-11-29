import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../consts';
import { type Lang, useTranslations } from '../i18n/ui';
import { getPostPath, getPublishedPosts } from './posts';

/** 言語ごとの RSS フィードを作る（/rss.xml と /en/rss.xml） */
export async function buildRss(context: APIContext, lang: Lang) {
	const t = useTranslations(lang);
	const posts = await getPublishedPosts(lang);
	return rss({
		title: SITE_TITLE,
		description: t('site.description'),
		site: context.site ?? '',
		customData: `<language>${lang}</language>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: getPostPath(post),
		})),
	});
}
