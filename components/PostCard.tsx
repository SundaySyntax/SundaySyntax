'use client';

import Link from 'next/link';
import { photo } from '@/content/site';
import { readStored, useStored, writeStored } from '@/lib/storage';
import type { Post } from '@/content/posts';

export function PostCard({ post }: { post: Omit<Post, 'Content'> }) {
  const saved = (JSON.parse(useStored('sunday-syntax-saved', '[]')) as string[]).includes(post.slug);
  function toggleSave() {
    const list: string[] = JSON.parse(readStored('sunday-syntax-saved', '[]'));
    const next = list.includes(post.slug) ? list.filter((item) => item !== post.slug) : [...list, post.slug];
    writeStored('sunday-syntax-saved', JSON.stringify(next));
  }
  return <article className="post-card"><div className="post-image"><img loading="lazy" width={800} height={450} src={photo(post.image, 800)} alt={post.title} /><span className="tag-float">{post.category}</span><button className={`save ${saved ? 'saved' : ''}`} onClick={toggleSave} aria-label={saved ? 'Remove bookmark' : 'Bookmark article'}>{saved ? '♥' : '♡'}</button></div><div className="post-body"><span className="tag">{post.category} · {post.readTime} MIN READ</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><p>{post.description}</p><div className="post-foot"><span>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {post.author}</span><Link className="read-link" href={`/posts/${post.slug}/`}>Read story ↗</Link></div></div></article>;
}
