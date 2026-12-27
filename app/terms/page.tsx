import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'The terms that apply when you read and use Sunday Syntax.';

export const metadata = pageMetadata({ title: 'Terms of Use', description, path: '/terms/' });

export default function Page() {
  return <StaticPage title='Terms of Use' tag='The details' description={description} path='/terms/'>
<p><em>Last updated: 27 December 2026.</em></p>
<h2 className="article-h2">Using this site</h2>
<p>Sunday Syntax publishes educational guides about computer science and technology. You may read, link to and share our articles for personal and educational use. You may not republish substantial portions of our content, scrape the site at scale, or present our work as your own without written permission.</p>
<h2 className="article-h2">Content accuracy</h2>
<p>We research carefully and cite sources, but technology changes and errors happen. Content is provided “as is” for general education; it is not professional advice for your specific situation. Always verify critical details against primary documentation before acting on them.</p>
<h2 className="article-h2">External tools and links</h2>
<p>Links to external sites and tools, including <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a>, are provided for convenience. We are not responsible for the content, availability or practices of external sites.</p>
<h2 className="article-h2">Acceptable use</h2>
<p>You agree not to misuse the site: no attempts to disrupt service, bypass security, inject malicious code, or use automated systems in ways that degrade the experience for other readers.</p>
<h2 className="article-h2">Changes</h2>
<p>We may revise these terms from time to time. Continued use of the site after changes means you accept the revised terms.</p>
</StaticPage>;
}
