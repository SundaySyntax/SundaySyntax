import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'Sunday Syntax is an independent journal of computer science and technology, written in English for curious readers everywhere.';

export const metadata = pageMetadata({ title: 'About Sunday Syntax', description, path: '/about/' });

export default function Page() {
  return <StaticPage title='About Sunday Syntax' tag='A note from the editors' description={description} path='/about/'>
<p>Sunday Syntax exists for one reason: the ideas underneath modern technology are fascinating, and they deserve explanations as good as the ideas themselves. How does a computer remember? Why do some algorithms finish in a blink while others would outlive the universe? What actually happens between typing a web address and seeing a page?</p>
<p>We answer questions like these with long, carefully researched guides. Every article is built from authoritative sources — textbooks, standards, documentation and peer-reviewed work — and written to be genuinely enjoyable to read, not merely correct.</p>
<h2 className="article-h2">What we cover</h2>
<ul>
<li><strong>Foundations</strong> — data, encoding, and how machines represent the world.</li>
<li><strong>Algorithms</strong> — problem-solving recipes and data structures.</li>
<li><strong>Systems</strong> — operating systems, compilers, memory and distributed computing.</li>
<li><strong>Internet</strong> — networks, the web and search.</li>
<li><strong>Data &amp; AI</strong> — databases and machine learning.</li>
<li><strong>Security</strong> — cryptography, privacy and defence.</li>
</ul>
<h2 className="article-h2">Our promise</h2>
<p>No thin content. No copied text. No invented numbers. If we publish a guide, it is because we researched it properly and believe it will still be worth reading years from now. Our <a className="article-link" href="/editorial-policy/">editorial policy</a> explains exactly how we work.</p>
<p>Sunday Syntax is a sister project of <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a>, a free collection of online tools. Many of our guides link to relevant MeridianParagon tools so you can experiment with the ideas yourself.</p>
<p>New here? Start with our <a className="article-link" href="/start-here/">Start Here</a> page.</p>
</StaticPage>;
}
