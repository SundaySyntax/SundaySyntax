import { posts } from '@/content/posts';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';

export const dynamic = 'force-static';

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = [...posts].sort((a, b) => b.date.localeCompare(a.date)).map((post) => {
    const url = escape(absoluteUrl(`/posts/${post.slug}/`));
    return `<item><title>${escape(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escape(post.description)}</description><category>${escape(post.category)}</category><dc:creator>${escape(post.author)}</dc:creator><pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate></item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escape(SITE_NAME)}</title>
<link>${escape(absoluteUrl('/'))}</link>
<description>${escape(SITE_DESCRIPTION)}</description>
<language>en</language>
<atom:link href="${escape(absoluteUrl('/rss.xml'))}" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
