import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'How Sunday Syntax handles information when you visit, read and subscribe.';

export const metadata = pageMetadata({ title: 'Privacy Policy', description, path: '/privacy-policy/' });

export default function Page() {
  return <StaticPage title='Privacy Policy' tag='The details' description={description} path='/privacy-policy/'>
<p><em>Last updated: 27 December 2026.</em></p>
<h2 className="article-h2">What we collect</h2>
<p>Sunday Syntax is a reading site. We do not require accounts, and we do not ask for your name or personal details to read our guides. Like most websites, our hosting and analytics tools may process standard technical information such as your IP address, browser type, device type, pages visited and referring site, in aggregate form, to understand readership and keep the site secure.</p>
<h2 className="article-h2">Cookies and local storage</h2>
<p>We use your browser&apos;s local storage to remember simple preferences, such as your light/dark theme choice and articles you have saved. If we display advertising (for example through Google AdSense) or use analytics (for example Google Analytics), those providers may set cookies to measure traffic and, where permitted, personalise ads. You can control cookies in your browser settings; blocking them does not prevent you from reading this site.</p>
<h2 className="article-h2">Newsletter</h2>
<p>If you subscribe to our newsletter, we store the email address you provide solely to send the newsletter. Every email includes an unsubscribe option, and we never sell subscriber addresses.</p>
<h2 className="article-h2">External links</h2>
<p>Our guides link to external sites, including our sister project <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> and sources we cite. Those sites have their own privacy policies, which we encourage you to read.</p>
<h2 className="article-h2">Your rights</h2>
<p>Depending on where you live, you may have rights to access, correct or delete personal data held about you, and to object to certain processing. To exercise any of these rights, contact us via the <a className="article-link" href="/contact/">contact page</a>.</p>
<h2 className="article-h2">Changes</h2>
<p>We may update this policy as the site evolves. Material changes will be reflected on this page with a new “last updated” date.</p>
</StaticPage>;
}
