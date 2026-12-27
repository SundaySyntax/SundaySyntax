import Link from 'next/link';
export const metadata = { title: 'Page not found' };

export default function NotFound() { return <main className="wrap not-found"><span className="eyebrow">404 · Off the map</span><h1>This page wandered off.</h1><p>The story you’re looking for may have moved or no longer exists.</p><Link className="subscribe-btn" href="/">Back to the homepage ↗</Link></main>; }
