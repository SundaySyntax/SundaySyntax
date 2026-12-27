import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Foundations', slug: 'foundations', description: 'How computers represent information, store data and turn electricity into thought.' },
  { name: 'Algorithms', slug: 'algorithms', description: 'Problem-solving recipes, data structures and the mathematics of efficiency.' },
  { name: 'Systems', slug: 'systems', description: 'Operating systems, compilers, memory and the machinery under every program.' },
  { name: 'Internet', slug: 'internet', description: 'Networks, the web, search and how billions of machines talk to each other.' },
  { name: 'Data & AI', slug: 'data-ai', description: 'Databases, machine learning and the systems that learn from information.' },
  { name: 'Security', slug: 'security', description: 'Cryptography, privacy and defending systems in a connected world.' },
];

export const authors = [
  { name: 'Sunday Syntax Editors', slug: 'sunday-syntax-editors', initials: 'SS' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
