import type { MetadataRoute } from 'next';
import { posts } from '@/content/posts';
import { absoluteUrl, imageUrl } from '@/content/site';
import { authors, authorPath, topics, topicPath } from '@/content/taxonomy';

export const dynamic = 'force-static';

const newest = (list: typeof posts) => list.map((post) => post.updated ?? post.date).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), lastModified: newest(posts), changeFrequency: 'daily', priority: 1 },
    ...['/about/','/contact/','/privacy-policy/','/terms/','/disclaimer/','/editorial-policy/','/start-here/'].map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => ({ url: absoluteUrl(`/posts/${post.slug}/`), lastModified: post.updated ?? post.date, images: [imageUrl(post.image).replace(/&/g, '&amp;')], changeFrequency: 'monthly', priority: 0.8 })),
    ...topics.map((topic) => ({ url: absoluteUrl(topicPath(topic.name)), lastModified: newest(posts.filter((post) => post.category === topic.name)) })),
    ...authors.map((author) => ({ url: absoluteUrl(authorPath(author.name)), lastModified: newest(posts.filter((post) => post.author === author.name)) })),
  ];
}
