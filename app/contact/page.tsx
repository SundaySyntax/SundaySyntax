import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'Questions, corrections, topic requests or partnership enquiries — here is how to reach the Sunday Syntax editors.';

export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function Page() {
  return <StaticPage title='Contact' tag='Get in touch' description={description} path='/contact/'>
<p>We read every message and reply to as many as we can. The fastest way to reach us is through our sister project, <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a>, where you will find the contact options for the team behind both sites.</p>
<h2 className="article-h2">Corrections</h2>
<p>Accuracy matters more to us than pride. If you spot an error in any guide — a wrong number, an outdated fact, a broken link — please tell us the article title and the passage in question. Verified corrections are made promptly and noted in the article.</p>
<h2 className="article-h2">Topic requests</h2>
<p>Is there a computer-science idea you have always wanted explained properly? Suggest it. Reader requests shape our publishing queue, especially topics where existing explanations are shallow or confusing.</p>
<h2 className="article-h2">Partnerships and advertising</h2>
<p>For advertising, sponsorship or collaboration enquiries, contact us through MeridianParagon with a short description of your proposal. We do not sell links, publish paid guest posts disguised as editorial content, or accept payment to change our conclusions.</p>
</StaticPage>;
}
