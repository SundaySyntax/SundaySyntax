import type { MDXComponents } from 'mdx/types';
import { BASE_PATH } from '@/content/site';

const components: MDXComponents = {
  h1: (props) => <h2 className="article-h2" {...props} />,
  h2: (props) => <h2 className="article-h2" {...props} />,
  h3: (props) => <h3 className="article-h3" {...props} />,
  blockquote: (props) => <blockquote className="article-quote" {...props} />,
  a: (props) => <a className="article-link" {...props} />,
  img: ({ alt = '', src, ...props }) => <img className="article-inline-image" alt={alt} src={typeof src === 'string' && src.startsWith('/') ? `${BASE_PATH}${src}` : src} {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
