import type { ReactNode } from 'react';

export function Callout({ title, tone = 'green', children }: { title: string; tone?: 'green' | 'orange'; children: ReactNode }) {
  return <aside className={`callout callout-${tone}`}><strong>{title}</strong><div>{children}</div></aside>;
}
