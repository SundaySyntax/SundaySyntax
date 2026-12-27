import type { ReactNode } from 'react';

export function KeyIdea({ title = 'Key idea', children }: { title?: string; children: ReactNode }) {
  return <aside className="key-idea"><span className="key-idea-label">◆ {title}</span><div>{children}</div></aside>;
}

export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return <div className="stat-row">{stats.map((s) => <div className="stat-cell" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>;
}

export function StepList({ steps }: { steps: { title: string; body: string }[] }) {
  return <ol className="step-list">{steps.map((s, i) => <li key={s.title}><span className="step-num">{i + 1}</span><div><strong>{s.title}</strong><p>{s.body}</p></div></li>)}</ol>;
}

export function PullQuote({ children, cite }: { children: ReactNode; cite?: string }) {
  return <figure className="pull-quote"><blockquote>{children}</blockquote>{cite && <figcaption>— {cite}</figcaption>}</figure>;
}

export function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return <div className="compare-wrap"><table className="compare-table"><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
}

export function ToolBox({ title = 'Try it yourself', children }: { title?: string; children: ReactNode }) {
  return <aside className="tool-box"><strong>🛠 {title}</strong><div>{children}</div></aside>;
}
