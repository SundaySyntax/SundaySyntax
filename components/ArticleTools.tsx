'use client';

import { useState } from 'react';

export function ArticleTools({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  }
  return <div className="article-tools"><span>Enjoyed this story?</span><button onClick={copyLink}>↗ {copied ? 'Link copied' : 'Copy article link'}</button><button onClick={() => window.print()}>⎙ Print</button><button onClick={() => { if (navigator.share) void navigator.share({ title, url: window.location.href }); else void copyLink(); }}>⇧ Share</button></div>;
}
