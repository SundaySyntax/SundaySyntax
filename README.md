# sunday-syntax — Premium Blog Starter

A clean Next.js + TypeScript + MDX blog built for static hosting on GitHub Pages.

## Requirements

- Node.js 20.19+
- pnpm 10+

## Install and run

```bash
pnpm install
pnpm run dev
```

Open http://localhost:3000.

## Build

```bash
pnpm build
```

The static site is exported to `out/`.

## Deploy with `pnpm ship`

1. Create a GitHub repository and push this project.
2. Set the repository's **Pages** source to **Deploy from a branch**.
3. Run these commands once (replace the URL):

```bash
git init
git add .
git commit -m "Initial sunday-syntax blog"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

4. Run:

```bash
pnpm ship
```

This builds the static site and publishes the `out/` directory to the `gh-pages` branch. In GitHub → Settings → Pages, select `gh-pages` and `/ (root)` if it is not already selected.

**Custom domain:** also create `public/CNAME` containing only your domain, so that a new deploy keeps it. Add your domain in GitHub Pages settings and configure the DNS records there. For a project URL like `username.github.io/repository`, put that full address in `.env.production`; the base path is set from it. A custom domain or `username.github.io` user site can use the root path without a base path.

## Your own images

Put the file in `public/images/` (about 1600×900, under 300 KB, no spaces in the name). Then:

- Cover: `image: '/images/my-photo.jpg'` in `content/posts.ts`
- Inside an article: `![What the picture shows](/images/my-photo.jpg)`

An Unsplash photo ID still works as `image` too.

## SEO

Put your real address in `.env.production` before you run `pnpm ship`. Canonical links, the sitemap, RSS and schema are built from it, and a `/repository` path in it also sets the base path.

Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` add the Search Console and Bing Webmaster verification tags.

When adding a post, give it `tags`, and set `updated` when you revise it. Add new writers to `content/taxonomy.ts`. Replace `public/og-default.png` to change the social preview image.

The build writes `sitemap.xml`, `robots.txt`, `rss.xml`, `feed.json`, `llms.txt` and `manifest.webmanifest` to `out/`. Crawlers only read `robots.txt` from the domain root, so on a `user.github.io/repo` site submit the sitemap in Search Console instead.

## Add a post

1. Create a new `.mdx` file in `content/posts/`.
2. Write the article using Markdown and optional React components.
3. Import it in `content/posts.ts` and add a metadata entry to the `posts` array.
4. Add a unique `slug`, title, description, category, date, reading time, author, image ID and popularity value.

Example MDX:

```mdx
import { Callout } from '@/components/Callout';

Your article text... (the page adds the title, so start subheadings at `##`)

<Callout title="Remember" tone="green">
  A reusable React callout inside MDX.
</Callout>
```

## Project structure

```text
sunday-syntax/
├── app/
│   ├── posts/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
├── content/
│   ├── posts/
│   └── posts.ts
├── public/
├── package.json
├── mdx.d.ts
├── pnpm-workspace.yaml
├── .npmrc
└── next.config.mjs
```

## Notes

- `output: 'export'` creates static HTML for GitHub Pages. Server Actions, API routes and request-time server rendering are not available on GitHub Pages.
- `images.unoptimized` allows remote article images in a static export. The demo uses Unsplash image URLs and therefore requires an internet connection to load those images.
- Bookmarks and theme preference are stored in the visitor's browser.
- The newsletter form is a frontend demonstration only. Connect a mailing-list provider to collect subscribers.
- `node-linker=hoisted` keeps installed dependencies in the root `node_modules`; this is a single-package project with no nested app packages.

## Sunday Syntax (real content, 2026-12-27)
This project now runs as **Sunday Syntax**, an English computer-science journal for an international audience: 12 long MDX guides (content/posts/), custom MDX components (components/mdx.tsx: KeyIdea, StatRow, StepList, PullQuote, CompareTable, ToolBox), locally generated cover images in public/images/ (no online images), and full pages: About, Contact, Privacy Policy, Terms, Disclaimer, Editorial Policy, Start Here. Header and footer link to https://meridianparagon.com.
Before deploying, set NEXT_PUBLIC_SITE_URL in .env.production to the real domain (currently the https://example.com placeholder).
