import Link from 'next/link';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';

export function StaticPage({ title, tag, description, path, children }: {
  title: string; tag: string; description: string; path: string; children: ReactNode;
}) {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: `${title} — ${SITE_NAME}`, description, url: absoluteUrl(path) },
    breadcrumbs([['Home', '/'], [title, path]]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{title}</span></div>
    <header className="article-header"><span className="tag">{tag}</span><h1>{title}</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">{children}</div></div>
  </div></main>;
}
