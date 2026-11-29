import type { APIContext } from 'astro';
import { buildRss } from '../../utils/rss';

export const GET = (context: APIContext) => buildRss(context, 'ja');
