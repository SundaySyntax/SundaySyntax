import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'Important limitations on the educational content published at Sunday Syntax.';

export const metadata = pageMetadata({ title: 'Disclaimer', description, path: '/disclaimer/' });

export default function Page() {
  return <StaticPage title='Disclaimer' tag='The details' description={description} path='/disclaimer/'>
<p><em>Last updated: 27 December 2026.</em></p>
<p>Sunday Syntax publishes general educational information about computer science and technology. Nothing on this site is professional, legal, financial or security advice for your particular circumstances.</p>
<h2 className="article-h2">Security content</h2>
<p>Our security guides explain concepts and widely accepted defensive practices. They are not a substitute for a professional security audit. Never test techniques described here on systems you do not own or have explicit permission to test.</p>
<h2 className="article-h2">AI and fast-moving topics</h2>
<p>Fields such as artificial intelligence move quickly. Figures, model capabilities and best practices described in an article reflect research at the time of writing and may be superseded. Check the article date and its sources.</p>
<h2 className="article-h2">External links</h2>
<p>We link to tools and sources we believe are useful, including our sister project <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a>. External content is outside our control and may change without notice.</p>
</StaticPage>;
}
