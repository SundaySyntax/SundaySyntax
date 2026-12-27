import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'How Sunday Syntax researches, writes, reviews and corrects its computer-science guides.';

export const metadata = pageMetadata({ title: 'Editorial Policy', description, path: '/editorial-policy/' });

export default function Page() {
  return <StaticPage title='Editorial Policy' tag='How we work' description={description} path='/editorial-policy/'>
<h2 className="article-h2">Research first</h2>
<p>Every Sunday Syntax guide starts with research, not with a word count. We build each article from authoritative material: standard textbooks, official documentation, technical standards, and peer-reviewed or institutional sources. Sources are listed at the end of every guide so readers can go deeper and check our work.</p>
<h2 className="article-h2">Depth over volume</h2>
<p>We publish long, substantive guides and refuse thin content. A topic is covered when we can explain it properly — what it is, how it works, why it matters, where it breaks, and how it connects to neighbouring ideas. If an article would not teach a curious reader something real, we do not publish it.</p>
<h2 className="article-h2">Accuracy and numbers</h2>
<p>We do not invent statistics, benchmarks or quotations. Numbers come from cited sources or from arithmetic we show. Where experts disagree or evidence is thin, we say so plainly instead of pretending certainty.</p>
<h2 className="article-h2">Original writing and images</h2>
<p>All articles are original writing. Cover images are generated for Sunday Syntax; we do not hotlink stock libraries. Images of people, when used, are natural, modest and professional.</p>
<h2 className="article-h2">Links and tools</h2>
<p>Guides may link to free tools at our sister project <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> where hands-on experimentation helps learning. Editorial conclusions are never for sale, and advertising never determines what we write.</p>
<h2 className="article-h2">Corrections</h2>
<p>When we get something wrong, we fix it and note the correction. Report errors via the <a className="article-link" href="/contact/">contact page</a>.</p>
</StaticPage>;
}
