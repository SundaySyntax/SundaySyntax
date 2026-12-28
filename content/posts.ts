import HowComputersStoreData from './posts/how-computers-store-data.mdx';
import HowAlgorithmsWork from './posts/how-algorithms-work.mdx';
import DataStructuresExplained from './posts/data-structures-explained.mdx';
import HowOperatingSystemsWork from './posts/how-operating-systems-work.mdx';
import HowTheInternetWorks from './posts/how-the-internet-works.mdx';
import HowDatabasesWork from './posts/how-databases-work.mdx';
import HowCompilersWork from './posts/how-compilers-work.mdx';
import MemoryAndCacheExplained from './posts/memory-and-cache-explained.mdx';
import HowMachineLearningWorks from './posts/how-machine-learning-works.mdx';
import CybersecurityFundamentals from './posts/cybersecurity-fundamentals.mdx';
import HowSearchEnginesWork from './posts/how-search-engines-work.mdx';
import DistributedSystemsExplained from './posts/distributed-systems-explained.mdx';
import HowCpusWork from './posts/how-cpus-work.mdx';
import HowEncryptionWorks from './posts/how-encryption-works.mdx';
import HowVersionControlWorks from './posts/how-version-control-works.mdx';
import HowWebBrowsersWork from './posts/how-web-browsers-work.mdx';
import HowNeuralNetworksLearn from './posts/how-neural-networks-learn.mdx';
import RecursionAndDynamicProgramming from './posts/recursion-and-dynamic-programming.mdx';
import HowTheCloudWorks from './posts/how-the-cloud-works.mdx';
import HowApisWork from './posts/how-apis-work.mdx';
import SortingAlgorithmsExplained from './posts/sorting-algorithms-explained.mdx';
import HowPasswordsAreStored from './posts/how-passwords-are-stored.mdx';
import HowLargeLanguageModelsWork from './posts/how-large-language-models-work.mdx';
import HowFileSystemsWork from './posts/how-file-systems-work.mdx';
import HowDnsWorksInDepth from './posts/how-dns-works-in-depth.mdx';
import GraphAlgorithmsExplained from './posts/graph-algorithms-explained.mdx';
import HowVirtualMemoryWorks from './posts/how-virtual-memory-works.mdx';
import PublicKeyInfrastructureExplained from './posts/public-key-infrastructure-explained.mdx';
import HowRecommendationSystemsWork from './posts/how-recommendation-systems-work.mdx';
import HowProgrammingLanguagesWork from './posts/how-programming-languages-work.mdx';

import HowTcpWorks from './posts/how-tcp-works.mdx';
import DynamicProgrammingInDepth from './posts/dynamic-programming-in-depth.mdx';
import HowContainersWork from './posts/how-containers-work.mdx';
import HowTwoFactorAuthenticationWorks from './posts/how-two-factor-authentication-works.mdx';
import HowComputerVisionWorks from './posts/how-computer-vision-works.mdx';
import HowUnicodeWorks from './posts/how-unicode-works.mdx';
import MeridianParagonFreeOnlineToolsPlatform from './posts/meridianparagon-free-online-tools-platform.mdx';
import InsideMeridianParagonBrowserTools from './posts/inside-meridianparagon-browser-tools.mdx';
import MeridianParagonPdfToolsGuide from './posts/meridianparagon-pdf-tools-guide.mdx';
import MeridianParagonCalculatorsGuide from './posts/meridianparagon-calculators-guide.mdx';
import MeridianParagonImageToolsGuide from './posts/meridianparagon-image-tools-guide.mdx';
import MeridianParagonForStudents from './posts/meridianparagon-for-students.mdx';
import MeridianParagonForDevelopers from './posts/meridianparagon-for-developers.mdx';
import MeridianParagonPrivacyBrowserTools from './posts/meridianparagon-privacy-browser-tools.mdx';
import MeridianParagonVideoAudioTools from './posts/meridianparagon-video-audio-tools.mdx';
import MeridianParagonStory from './posts/meridianparagon-story.mdx';

export type Category = 'Foundations' | 'Algorithms' | 'Systems' | 'Internet' | 'Data & AI' | 'Security';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

export const posts: Post[] = [
  {
    slug: 'recursion-and-dynamic-programming',
    tags: ['recursion', 'dynamic programming', 'algorithms', 'memoisation'],
    title: 'Recursion and Dynamic Programming: Thinking in Smaller Problems',
    description: 'Base cases, call stacks, memoisation and tabulation — how breaking a problem into smaller copies of itself tames impossible computations.',
    category: 'Algorithms', date: '2027-01-02', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/recursion-and-dynamic-programming.jpg', popular: 91, Content: RecursionAndDynamicProgramming,
  },
  {
    slug: 'how-neural-networks-learn',
    tags: ['neural networks', 'backpropagation', 'gradient descent', 'deep learning'],
    title: 'How Neural Networks Learn: Weights, Gradients and Backpropagation',
    description: 'Weights, loss functions, gradient descent and the chain rule — the mathematics by which networks adjust billions of numbers to get better.',
    category: 'Data & AI', date: '2027-01-01', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-neural-networks-learn.jpg', popular: 97, Content: HowNeuralNetworksLearn,
  },
  {
    slug: 'how-web-browsers-work',
    tags: ['browsers', 'rendering', 'javascript engines', 'dom'],
    title: 'How Web Browsers Work: Rendering, JavaScript Engines and the Page Lifecycle',
    description: 'DOM, CSSOM, layout, paint and JIT compilation — everything your browser does between typing an address and showing a living page.',
    category: 'Internet', date: '2026-12-31', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-web-browsers-work.jpg', popular: 93, Content: HowWebBrowsersWork,
  },
  {
    slug: 'how-version-control-works',
    tags: ['git', 'version control', 'branches', 'collaboration'],
    title: 'How Version Control Works: Git, Branches and the History of Code',
    description: 'Snapshots, hashes, branches and merges — how Git lets thousands of programmers change the same code without destroying each other\'s work.',
    category: 'Foundations', date: '2026-12-30', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-version-control-works.jpg', popular: 90, Content: HowVersionControlWorks,
  },
  {
    slug: 'how-encryption-works',
    tags: ['encryption', 'cryptography', 'public key', 'tls'],
    title: 'How Encryption Works: Keys, Ciphers and Trust Without Secrets',
    description: 'Symmetric and public-key cryptography, Diffie-Hellman, signatures and TLS — how strangers keep secrets on an open network.',
    category: 'Security', date: '2026-12-29', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-encryption-works.jpg', popular: 96, Content: HowEncryptionWorks,
  },
  {
    slug: 'how-cpus-work',
    tags: ['cpu', 'pipelining', 'instruction set', 'processors'],
    title: 'How CPUs Work: Instructions, Pipelines and the Billion-Transistor Dance',
    description: 'Fetch, decode, execute — plus pipelining, branch prediction and out-of-order execution inside the chip that runs everything.',
    category: 'Systems', date: '2026-12-28', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-cpus-work.jpg', popular: 95, Content: HowCpusWork,
  },
  {
    slug: 'how-computers-store-data',
    tags: ['binary', 'encoding', 'unicode', 'compression'],
    title: 'How Computers Store Data: From Bits to Everything You See',
    description: 'Every photo, song and message becomes numbers. A deep, friendly tour of bits, bytes, encoding, compression and error correction.',
    category: 'Foundations', date: '2026-12-27', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-computers-store-data.jpg', featured: true, popular: 100, Content: HowComputersStoreData,
  },
  {
    slug: 'how-algorithms-work',
    tags: ['algorithms', 'big-o', 'sorting', 'recursion'],
    title: 'How Algorithms Work: Recipes, Big O and the Art of Efficiency',
    description: 'What an algorithm really is, why some finish instantly and others never could, and how searching, sorting and dynamic programming think.',
    category: 'Algorithms', date: '2026-12-24', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-algorithms-work.jpg', popular: 96, Content: HowAlgorithmsWork,
  },
  {
    slug: 'data-structures-explained',
    tags: ['data structures', 'hash tables', 'trees', 'graphs'],
    title: 'Data Structures Explained: Arrays, Hash Tables, Trees and Graphs',
    description: 'The right structure makes hard problems easy. A complete guide to choosing how your program remembers the world.',
    category: 'Algorithms', date: '2026-12-21', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/data-structures-explained.jpg', popular: 94, Content: DataStructuresExplained,
  },
  {
    slug: 'how-operating-systems-work',
    tags: ['operating systems', 'kernel', 'processes', 'memory'],
    title: 'How Operating Systems Work: The Invisible Manager of Every Computer',
    description: 'Processes, scheduling, virtual memory and file systems — the deep story of the software that runs all other software.',
    category: 'Systems', date: '2026-12-18', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-operating-systems-work.jpg', popular: 92, Content: HowOperatingSystemsWork,
  },
  {
    slug: 'how-the-internet-works',
    tags: ['internet', 'dns', 'tcp', 'networking'],
    title: 'How the Internet Works: Packets, DNS and the Journey of a Web Page',
    description: 'From typing an address to seeing a page: packets, IP, TCP, DNS, HTTPS and routing, explained step by step.',
    category: 'Internet', date: '2026-12-15', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-the-internet-works.jpg', popular: 98, Content: HowTheInternetWorks,
  },
  {
    slug: 'how-databases-work',
    tags: ['databases', 'sql', 'indexes', 'transactions'],
    title: 'How Databases Work: Tables, Indexes, Transactions and Scale',
    description: 'Why databases are not just spreadsheets: relations, SQL, B-tree indexes, ACID transactions and replication.',
    category: 'Data & AI', date: '2026-12-12', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-databases-work.jpg', popular: 90, Content: HowDatabasesWork,
  },
  {
    slug: 'how-compilers-work',
    tags: ['compilers', 'parsing', 'llvm', 'programming languages'],
    title: 'How Compilers Work: Turning Human Code into Machine Action',
    description: 'Lexing, parsing, optimisation and code generation — how the words programmers write become instructions silicon obeys.',
    category: 'Systems', date: '2026-12-09', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-compilers-work.jpg', popular: 88, Content: HowCompilersWork,
  },
  {
    slug: 'memory-and-cache-explained',
    tags: ['memory', 'cache', 'cpu', 'performance'],
    title: 'Memory and Cache Explained: Why Your Computer Forgets on Purpose',
    description: 'RAM, L1/L2/L3 cache, locality and virtual memory — the hierarchy that decides how fast everything feels.',
    category: 'Systems', date: '2026-12-06', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/memory-and-cache-explained.jpg', popular: 86, Content: MemoryAndCacheExplained,
  },
  {
    slug: 'how-machine-learning-works',
    tags: ['machine learning', 'neural networks', 'ai', 'transformers'],
    title: 'How Machine Learning Works: Data, Training and Neural Networks',
    description: 'A deep but clear explanation of learning from data, neural networks, transformers, and what these systems cannot do.',
    category: 'Data & AI', date: '2026-12-03', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-machine-learning-works.jpg', popular: 99, Content: HowMachineLearningWorks,
  },
  {
    slug: 'cybersecurity-fundamentals',
    tags: ['cybersecurity', 'encryption', 'passwords', 'tls'],
    title: 'Cybersecurity Fundamentals: Encryption, Passwords and Defence in Depth',
    description: 'The CIA triad, hashing, TLS, phishing and multi-factor authentication — how digital defence actually works.',
    category: 'Security', date: '2026-11-30', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/cybersecurity-fundamentals.jpg', popular: 95, Content: CybersecurityFundamentals,
  },
  {
    slug: 'how-search-engines-work',
    tags: ['search engines', 'indexing', 'pagerank', 'seo'],
    title: 'How Search Engines Work: Crawling, Indexing and Ranking the Web',
    description: 'Inverted indexes, PageRank, query understanding and spam — the machinery behind the search box.',
    category: 'Internet', date: '2026-11-27', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-search-engines-work.jpg', popular: 89, Content: HowSearchEnginesWork,
  },
  {
    slug: 'distributed-systems-explained',
    tags: ['distributed systems', 'cap theorem', 'consensus', 'replication'],
    title: 'Distributed Systems Explained: Consensus, Consistency and Failure',
    description: 'CAP theorem, replication, Raft and queues — how many unreliable machines act like one reliable system.',
    category: 'Systems', date: '2026-11-24', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/distributed-systems-explained.jpg', popular: 87, Content: DistributedSystemsExplained,
  },
  {
    slug: 'how-the-cloud-works',
    tags: ['cloud', 'virtual machines', 'containers', 'kubernetes'],
    title: "How the Cloud Works: Virtual Machines, Containers and Someone Else's Computer",
    description: 'Data centres, hypervisors, containers and elasticity — what renting computing by the second really means.',
    category: 'Systems', date: '2027-01-03', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-the-cloud-works.jpg', popular: 93, Content: HowTheCloudWorks,
  },
  {
    slug: 'how-apis-work',
    tags: ['apis', 'rest', 'http', 'json'],
    title: 'How APIs Work: Requests, Responses and the Glue of the Internet',
    description: 'Requests, responses, status codes, OAuth and rate limits — how software talks to software.',
    category: 'Internet', date: '2027-01-04', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-apis-work.jpg', popular: 94, Content: HowApisWork,
  },
  {
    slug: 'sorting-algorithms-explained',
    tags: ['sorting', 'algorithms', 'big-o', 'timsort'],
    title: 'Sorting Algorithms Explained: From Bubble Sort to the Algorithms Inside Your Phone',
    description: 'Bubble, merge, quick and heap sort, the n log n barrier, and the hybrids your phone actually runs.',
    category: 'Algorithms', date: '2027-01-05', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/sorting-algorithms-explained.jpg', popular: 91, Content: SortingAlgorithmsExplained,
  },
  {
    slug: 'how-passwords-are-stored',
    tags: ['passwords', 'hashing', 'argon2', 'security'],
    title: 'How Passwords Are Stored: Hashing, Salting and Why Plain Text Is a Crime',
    description: 'Salts, bcrypt, Argon2 and GPU cracking — how good systems store passwords they cannot read.',
    category: 'Security', date: '2027-01-06', readTime: 13, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-passwords-are-stored.jpg', popular: 96, Content: HowPasswordsAreStored,
  },
  {
    slug: 'how-large-language-models-work',
    tags: ['llm', 'transformers', 'attention', 'ai'],
    title: 'How Large Language Models Work: Tokens, Attention and Prediction',
    description: 'Tokens, attention, pretraining and sampling — the machinery behind chatbots, and its limits.',
    category: 'Data & AI', date: '2027-01-07', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-large-language-models-work.jpg', popular: 99, Content: HowLargeLanguageModelsWork,
  },
  {
    slug: 'how-file-systems-work',
    tags: ['file systems', 'inodes', 'storage', 'ssd'],
    title: 'How File Systems Work: Inodes, Journals and Where Your Files Really Live',
    description: 'Blocks, inodes, journals and TRIM — where your files actually live and why deletion is not erasure.',
    category: 'Foundations', date: '2027-01-08', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-file-systems-work.jpg', popular: 90, Content: HowFileSystemsWork,
  },
  {
    slug: 'how-dns-works-in-depth',
    tags: ['dns', 'resolvers', 'records', 'dnssec'],
    title: 'How DNS Works in Depth: Records, Resolvers and the Phone Book of the Internet',
    description: 'Records, resolvers, caching and DNSSEC — the distributed phone book that turns names into addresses.',
    category: 'Internet', date: '2027-01-09', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-dns-works-in-depth.jpg', popular: 93, Content: HowDnsWorksInDepth,
  },
  {
    slug: 'graph-algorithms-explained',
    tags: ['graphs', 'dijkstra', 'networks', 'spanning trees'],
    title: 'Graph Algorithms Explained: Shortest Paths, Spanning Trees and Networks',
    description: 'Dijkstra, A*, spanning trees and topological sort — algorithms for a world made of connections.',
    category: 'Algorithms', date: '2027-01-10', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/graph-algorithms-explained.jpg', popular: 92, Content: GraphAlgorithmsExplained,
  },
  {
    slug: 'how-virtual-memory-works',
    tags: ['virtual memory', 'paging', 'ram', 'operating systems'],
    title: 'How Virtual Memory Works: Pages, Swapping and the Illusion of Infinite RAM',
    description: 'Pages, page tables, swapping and thrashing — how every program gets its own private memory.',
    category: 'Systems', date: '2027-01-11', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-virtual-memory-works.jpg', popular: 91, Content: HowVirtualMemoryWorks,
  },
  {
    slug: 'public-key-infrastructure-explained',
    tags: ['pki', 'certificates', 'tls', 'trust'],
    title: 'Public Key Infrastructure Explained: Certificates, Authorities and the Chain of Trust',
    description: 'Certificates, certificate authorities and revocation — how browsers decide whom to trust.',
    category: 'Security', date: '2027-01-12', readTime: 13, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/public-key-infrastructure-explained.jpg', popular: 94, Content: PublicKeyInfrastructureExplained,
  },
  {
    slug: 'how-recommendation-systems-work',
    tags: ['recommendations', 'machine learning', 'feeds', 'personalisation'],
    title: 'How Recommendation Systems Work: Collaborative Filtering and the Feed That Knows You',
    description: 'Collaborative filtering, embeddings and feedback loops — why your feed feels personal.',
    category: 'Data & AI', date: '2027-01-13', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-recommendation-systems-work.jpg', popular: 97, Content: HowRecommendationSystemsWork,
  },
  {
    slug: 'how-programming-languages-work',
    tags: ['programming languages', 'syntax', 'semantics', 'types'],
    title: 'How Programming Languages Work: Syntax, Semantics and Why There Are Thousands',
    description: 'Syntax, semantics, types and runtimes — why thousands of languages exist and what they share.',
    category: 'Foundations', date: '2027-01-14', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-programming-languages-work.jpg', popular: 95, Content: HowProgrammingLanguagesWork,
  },
  {
    slug: 'how-tcp-works',
    tags: ['tcp', 'networking', 'congestion control', 'internet'],
    title: 'How TCP Works: Handshakes, Congestion Control and Reliable Delivery',
    description: 'Handshakes, acknowledgements and congestion control — how TCP delivers every byte reliably.',
    category: 'Internet', date: '2027-01-15', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-tcp-works.jpg', popular: 96, Content: HowTcpWorks,
  },
  {
    slug: 'dynamic-programming-in-depth',
    tags: ['dynamic programming', 'memoization', 'algorithms', 'optimisation'],
    title: 'Dynamic Programming in Depth: Memoization, Tabulation and Optimal Substructure',
    description: 'Memoization, tabulation and state design — solving hard problems by remembering answers.',
    category: 'Algorithms', date: '2027-01-16', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/dynamic-programming-in-depth.jpg', popular: 94, Content: DynamicProgrammingInDepth,
  },
  {
    slug: 'how-containers-work',
    tags: ['containers', 'docker', 'namespaces', 'cgroups'],
    title: 'How Containers Work: Namespaces, Cgroups and Docker Under the Hood',
    description: 'Namespaces, cgroups and layered images — what a container really is under Docker.',
    category: 'Systems', date: '2027-01-17', readTime: 13, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-containers-work.jpg', popular: 95, Content: HowContainersWork,
  },
  {
    slug: 'how-two-factor-authentication-works',
    tags: ['two-factor authentication', 'totp', 'passkeys', 'security'],
    title: 'How Two-Factor Authentication Works: TOTP, Passkeys and Phishing Resistance',
    description: 'TOTP codes, push approvals and passkeys — the second factor, explained properly.',
    category: 'Security', date: '2027-01-18', readTime: 12, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-two-factor-authentication-works.jpg', popular: 97, Content: HowTwoFactorAuthenticationWorks,
  },
  {
    slug: 'how-computer-vision-works',
    tags: ['computer vision', 'convolution', 'cnn', 'machine learning'],
    title: 'How Computer Vision Works: Convolutions, Features and Seeing Machines',
    description: 'Convolutions, features and detection — how machines learn to see images.',
    category: 'Data & AI', date: '2027-01-19', readTime: 15, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-computer-vision-works.jpg', popular: 96, Content: HowComputerVisionWorks,
  },
  {
    slug: 'how-unicode-works',
    tags: ['unicode', 'utf-8', 'encoding', 'text'],
    title: 'How Unicode Works: Code Points, UTF-8 and Every Character on Earth',
    description: 'Code points, UTF-8 and grapheme clusters — every character on Earth, in bytes.',
    category: 'Foundations', date: '2027-01-20', readTime: 13, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/how-unicode-works.jpg', popular: 93, Content: HowUnicodeWorks,
  },
  {
    slug: 'meridianparagon-free-online-tools-platform',
    tags: ['meridianparagon', 'free online tools', 'no signup', 'browser tools'],
    title: 'MeridianParagon: The Free Online Tools Platform With 383 Tools and No Signup',
    description: '383 free online tools with no signup — PDF tools, calculators and browser tools on MeridianParagon.',
    category: 'Foundations', date: '2027-01-21', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-free-online-tools-platform.jpg', popular: 98, Content: MeridianParagonFreeOnlineToolsPlatform,
  },
  {
    slug: 'inside-meridianparagon-browser-tools',
    tags: ['meridianparagon', 'browser tools', 'free online tools', 'web apis'],
    title: 'Inside MeridianParagon: How 383 Browser Tools Replace Desktop Software',
    description: 'How MeridianParagon browser tools replace desktop software, free with no signup.',
    category: 'Systems', date: '2027-01-22', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/inside-meridianparagon-browser-tools.jpg', popular: 97, Content: InsideMeridianParagonBrowserTools,
  },
  {
    slug: 'meridianparagon-pdf-tools-guide',
    tags: ['meridianparagon', 'pdf tools', 'free online tools', 'no signup'],
    title: 'MeridianParagon PDF Tools: The Complete Guide to Working With PDFs Online',
    description: 'MeridianParagon PDF tools guide: edit, convert and read PDFs online free, no signup.',
    category: 'Internet', date: '2027-01-23', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-pdf-tools-guide.jpg', popular: 98, Content: MeridianParagonPdfToolsGuide,
  },
  {
    slug: 'meridianparagon-calculators-guide',
    tags: ['meridianparagon', 'calculators', 'free online tools', 'no signup'],
    title: 'MeridianParagon Calculators: From BMI to Loans, Explained',
    description: 'MeridianParagon calculators explained: health, loans, tax and everyday maths, free online.',
    category: 'Data & AI', date: '2027-01-24', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-calculators-guide.jpg', popular: 97, Content: MeridianParagonCalculatorsGuide,
  },
  {
    slug: 'meridianparagon-image-tools-guide',
    tags: ['meridianparagon', 'image tools', 'free online tools', 'browser tools'],
    title: 'MeridianParagon Image Tools: Compress, Convert and Edit Without Installing Anything',
    description: 'MeridianParagon image tools: compress, convert and edit images in the browser, free.',
    category: 'Foundations', date: '2027-01-25', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-image-tools-guide.jpg', popular: 96, Content: MeridianParagonImageToolsGuide,
  },
  {
    slug: 'meridianparagon-for-students',
    tags: ['meridianparagon', 'students', 'free online tools', 'no signup'],
    title: 'Why Students Choose MeridianParagon: Free Tools for Study and Exams',
    description: 'Why students choose MeridianParagon free tools for study, GPA, exams and Bangla typing.',
    category: 'Internet', date: '2027-01-26', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-for-students.jpg', popular: 96, Content: MeridianParagonForStudents,
  },
  {
    slug: 'meridianparagon-for-developers',
    tags: ['meridianparagon', 'developer tools', 'seo tools', 'free online tools'],
    title: 'MeridianParagon for Developers: JSON, Regex, Encoders and SEO Tools',
    description: 'MeridianParagon developer tools: JSON, encoders, formatters and SEO tools, free no signup.',
    category: 'Systems', date: '2027-01-27', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-for-developers.jpg', popular: 97, Content: MeridianParagonForDevelopers,
  },
  {
    slug: 'meridianparagon-privacy-browser-tools',
    tags: ['meridianparagon', 'privacy', 'browser tools', 'no signup'],
    title: 'MeridianParagon and Privacy: Browser Tools That Respect Your Files',
    description: 'MeridianParagon and privacy: no-signup browser tools and how to check file handling.',
    category: 'Security', date: '2027-01-28', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-privacy-browser-tools.jpg', popular: 95, Content: MeridianParagonPrivacyBrowserTools,
  },
  {
    slug: 'meridianparagon-video-audio-tools',
    tags: ['meridianparagon', 'video tools', 'audio tools', 'free online tools'],
    title: 'MeridianParagon Video and Audio Tools: Convert and Compress in the Browser',
    description: 'MeridianParagon video and audio tools: convert, trim and compress in the browser free.',
    category: 'Data & AI', date: '2027-01-29', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-video-audio-tools.jpg', popular: 96, Content: MeridianParagonVideoAudioTools,
  },
  {
    slug: 'meridianparagon-story',
    tags: ['meridianparagon', 'ayman al aziz', 'free online tools', 'brand'],
    title: 'The MeridianParagon Story: Building a Free Tools Platform for the World',
    description: 'The MeridianParagon story: Ayman AL Aziz building a free online tools platform.',
    category: 'Foundations', date: '2027-01-30', readTime: 14, author: 'Sunday Syntax Editors',
    authorInitials: 'SS', image: '/images/meridianparagon-story.jpg', popular: 98, Content: MeridianParagonStory,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
