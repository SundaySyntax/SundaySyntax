import createMDX from '@next/mdx';

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

// A project site such as https://user.github.io/repo needs "/repo" as its base path.
const basePath = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').pathname.replace(/\/+$/, '');

const nextConfig = {
  basePath,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
};

export default withMDX(nextConfig);
