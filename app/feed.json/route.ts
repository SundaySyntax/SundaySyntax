import { posts } from '@/content/posts';
import { absoluteUrl, imageUrl, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    version: 'https://jsonfeed.org/version/1.1',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    home_page_url: absoluteUrl('/'),
    feed_url: absoluteUrl('/feed.json'),
    language: 'en',
    items: [...posts].sort((a, b) => b.date.localeCompare(a.date)).map((post) => {
      const url = absoluteUrl(`/posts/${post.slug}/`);
      return { id: url, url, title: post.title, summary: post.description, content_text: post.description, image: imageUrl(post.image), date_published: `${post.date}T12:00:00Z`, authors: [{ name: post.author }], tags: post.tags };
    }),
  });
}
