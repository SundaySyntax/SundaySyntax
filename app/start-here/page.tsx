import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'The best path through Sunday Syntax, whether you are a student, a working developer or simply curious.';

export const metadata = pageMetadata({ title: 'Start Here', description, path: '/start-here/' });

export default function Page() {
  return <StaticPage title='Start Here' tag='New reader guide' description={description} path='/start-here/'>
<p>Welcome to Sunday Syntax. Our guides are long because the ideas deserve it — but you do not need to read them in any special order. Here is a path that builds beautifully, layer by layer.</p>
<h2 className="article-h2">1. Begin with foundations</h2>
<p>Start with <a className="article-link" href="/posts/how-computers-store-data/">how computers store data</a>: bits, bytes, text, images and compression. Everything else in computing stands on this ground.</p>
<h2 className="article-h2">2. Learn how problems are solved</h2>
<p>Next, <a className="article-link" href="/posts/how-algorithms-work/">how algorithms work</a> and <a className="article-link" href="/posts/data-structures-explained/">data structures explained</a>. Together they are the grammar of all software.</p>
<h2 className="article-h2">3. Meet the machinery</h2>
<p>Then look under the hood: <a className="article-link" href="/posts/how-operating-systems-work/">operating systems</a>, <a className="article-link" href="/posts/memory-and-cache-explained/">memory and cache</a>, and <a className="article-link" href="/posts/how-compilers-work/">compilers</a>.</p>
<h2 className="article-h2">4. Connect everything</h2>
<p>Finish the core tour with <a className="article-link" href="/posts/how-the-internet-works/">how the internet works</a>, <a className="article-link" href="/posts/how-databases-work/">databases</a>, <a className="article-link" href="/posts/how-search-engines-work/">search engines</a> and <a className="article-link" href="/posts/distributed-systems-explained/">distributed systems</a>.</p>
<h2 className="article-h2">5. The modern frontier</h2>
<p>Finally, <a className="article-link" href="/posts/how-machine-learning-works/">machine learning</a> and <a className="article-link" href="/posts/cybersecurity-fundamentals/">cybersecurity fundamentals</a> — the two forces reshaping everything above.</p>
<p>Want to experiment as you read? Our sister project <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> offers free tools for nearly every idea in these guides.</p>
</StaticPage>;
}
