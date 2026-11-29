import { getCollection } from 'astro:content';

/**
 * 公開する記事を新しい順に返す。
 * 本番ビルドでは draft: true の記事を除き、開発サーバーでは下書きも含める。
 */
export async function getPublishedPosts() {
	const posts = await getCollection('blog', ({ data }) => !import.meta.env.PROD || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
