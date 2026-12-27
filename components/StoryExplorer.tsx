'use client';

import { useMemo, useState } from 'react';
import { posts } from '@/content/posts';
import { PostCard } from './PostCard';

const categories = ['All articles', 'Foundations', 'Algorithms', 'Systems', 'Internet', 'Data & AI', 'Security'] as const;

export function StoryExplorer() {
  const [category, setCategory] = useState<typeof categories[number]>('All articles');
  const [sort, setSort] = useState('latest');
  const [shown, setShown] = useState(6);
  const filtered = useMemo(() => {
    const list = posts.filter((post) => category === 'All articles' || post.category === category);
    if (sort === 'popular') list.sort((a, b) => b.popular - a.popular);
    if (sort === 'reading') list.sort((a, b) => a.readTime - b.readTime);
    if (sort === 'latest') list.sort((a, b) => b.date.localeCompare(a.date));
    return list;
  }, [category, sort]);
  return <><div className="filters"><div className="chips">{categories.map((item) => <button key={item} className={`chip ${category === item ? 'active' : ''}`} onClick={() => { setCategory(item); setShown(6); }}>{item}</button>)}</div><select className="sort" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort articles"><option value="latest">Sort: Latest</option><option value="popular">Most popular</option><option value="reading">Quick reads</option></select></div><div className="post-grid">{filtered.slice(0, shown).map((post) => <PostCard key={post.slug} post={post}/>)}</div>{filtered.length > shown && <div className="load-wrap"><button className="load-btn" onClick={() => setShown((value) => value + 3)}>Load more articles ↓</button></div>}</>;
}
