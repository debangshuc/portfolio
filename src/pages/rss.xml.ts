import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getVisiblePosts } from '../lib/content';
import { absoluteUrl } from '../lib/paths';

const MAX_ITEMS = 20;

export const GET: APIRoute = async () => {
  const posts = (await getVisiblePosts()).slice(0, MAX_ITEMS);

  return rss({
    title: `Engineering log — ${site.name}`,
    description:
      'Notes from debugging, building, and working through computer science by Debangshu Chakraborty.',
    site: absoluteUrl('/'),
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.publishedAt,
      link: absoluteUrl(`/log/${post.slug}/`),
      categories: post.tags,
    })),
    trailingSlash: true,
    customData: '<language>en-GB</language>',
  });
};
