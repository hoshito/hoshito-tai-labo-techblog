import { type CollectionEntry, getCollection } from 'astro:content';
import { type Alternates, isLang, type Lang, localizePath } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

// 記事の id は src/content/blog/ からの相対パス（例: "ja/hello-techblog"）。
// 先頭のフォルダ名が言語、残りが URL のスラッグになる。

/** 記事の言語（ja / en） */
export function getPostLang(post: Post): Lang {
	const [lang] = post.id.split('/');
	if (!isLang(lang)) {
		throw new Error(
			`記事 "${post.id}" は src/content/blog/ja/ か src/content/blog/en/ に置いてください`,
		);
	}
	return lang;
}

/** 言語フォルダを除いたスラッグ（日英で同じなら翻訳ペアとみなす） */
export function getPostSlug(post: Post): string {
	return post.id.split('/').slice(1).join('/');
}

/** 記事ページのパス（例: /blog/hello-techblog/、/en/blog/hello-techblog/） */
export function getPostPath(post: Post): string {
	return localizePath(getPostLang(post), `/blog/${getPostSlug(post)}/`);
}

/** 本番では draft: true を除く。開発サーバーでは下書きも含める */
async function getVisiblePosts(): Promise<Post[]> {
	return getCollection('blog', ({ data }) => !import.meta.env.PROD || !data.draft);
}

/** 指定した言語の公開記事を新しい順に返す */
export async function getPublishedPosts(lang: Lang): Promise<Post[]> {
	const posts = (await getVisiblePosts()).filter((post) => getPostLang(post) === lang);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 記事の各言語版のパス。翻訳が公開されていない言語は含まない */
export async function getPostAlternates(post: Post): Promise<Alternates> {
	const slug = getPostSlug(post);
	const siblings = (await getVisiblePosts()).filter((p) => getPostSlug(p) === slug);
	return Object.fromEntries(siblings.map((p) => [getPostLang(p), getPostPath(p)]));
}

/** 記事ページの getStaticPaths 用 */
export async function getPostStaticPaths(lang: Lang) {
	const posts = await getPublishedPosts(lang);
	return Promise.all(
		posts.map(async (post) => ({
			params: { slug: getPostSlug(post) },
			props: { post, alternates: await getPostAlternates(post) },
		})),
	);
}
