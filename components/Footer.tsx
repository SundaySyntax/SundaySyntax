import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">S</span> Sunday Syntax.</Link><p>Deep, readable guides to computer science and technology — algorithms, systems, the internet, data, AI and security, explained clearly for curious readers everywhere.</p><div className="socials"><a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/#topics">Topics</Link><Link href="/start-here/">Start here</Link><Link href="/about/">About</Link><Link href="/contact/">Contact</Link></div>
    <div><h4>Topics</h4><Link href="/topics/foundations/">Foundations</Link><Link href="/topics/algorithms/">Algorithms</Link><Link href="/topics/systems/">Systems</Link><Link href="/topics/internet/">Internet</Link><Link href="/topics/data-ai/">Data &amp; AI</Link><Link href="/topics/security/">Security</Link></div>
    <div><h4>The details</h4><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><Link href="/editorial-policy/">Editorial policy</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Sunday Syntax. Written with curiosity.</span><span>Free tools at <a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a>.</span></div></div></footer>;
}
