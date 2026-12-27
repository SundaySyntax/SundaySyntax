import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { posts } from '@/content/posts';
import { breadcrumbs, itemList, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';
import { authors } from '@/content/taxonomy';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return authors.map(({ slug }) => ({ slug }));
}

async function find(params: Props['params']) {
  const { slug } = await params;
  const item = authors.find((entry) => entry.slug === slug);
  if (!item) notFound();
  const path = `/authors/${item.slug}/`;
  return { item, path, description: `Read every story by ${item.name} on ${SITE_NAME}.`, stories: posts.filter((post) => post.author === item.name) };
}

export async function generateMetadata({ params }: Props) {
  const { item, path, description } = await find(params);
  return pageMetadata({ title: item.name, description, path, type: 'profile' });
}

export default async function Page({ params }: Props) {
  const { item, path, description, stories } = await find(params);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', name: item.name, description, url: absoluteUrl(path), mainEntity: { '@type': 'Person', name: item.name, url: absoluteUrl(path) } },
    itemList(stories.map((post) => `/posts/${post.slug}/`)),
    breadcrumbs([['Home', '/'], [item.name, path]]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{item.name}</span></div>
    <header className="article-header"><span className="tag">Author</span><h1>{item.name}</h1><p>{description}</p></header>
    <h2 className="article-h2">Stories</h2>
    <div className="post-grid">{stories.map(({ Content: _, ...post }) => <PostCard key={post.slug} post={post}/>)}</div>
  </div></main>;
}
