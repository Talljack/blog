<div align="center">
  <h1>talljack.me</h1>
  <p><strong>Personal editorial blog, indie apps showcase, and zero-login Upstash Redis interactive platform built with Next.js 16 and React 19.</strong></p>

  <p>
    <strong>English</strong> | <a href="./README_zh.md">简体中文</a>
  </p>

  <p>
    <a href="https://www.talljack.me"><img src="https://img.shields.io/badge/Live-talljack.me-bef264?labelColor=1c1917" alt="Live Site"></a>
    <img src="https://img.shields.io/badge/Next.js-16.1-111110?logo=nextdotjs&logoColor=white" alt="Next.js 16">
    <img src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" alt="React 19">
    <img src="https://img.shields.io/badge/Upstash-Redis-00e9a3?labelColor=1c1917" alt="Upstash Redis">
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e" alt="MIT License"></a>
  </p>
</div>

<p align="center">
  <a href="https://www.talljack.me">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./docs/readme-hero-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="./docs/readme-hero-light.svg">
      <img alt="talljack.me — Editorial Blog & Indie Builder Studio" src="./docs/readme-hero-light.svg" width="100%">
    </picture>
  </a>
</p>

---

## Key Capabilities

- **Editorial Markdown / MDX Blog**: Series (`series` + `seriesOrder`), topic categories, tag pages, auto-generated Table of Contents, reading-time estimates, related posts, and 1-click **Copy Markdown** for AI readers.
- **Popular Ranking & Global Command Palette**: Live **Top 5 Most Read** module, `Latest / Popular` sort toggle, and `⌘K` instant search across posts, tools, and pages.
- **Zero-Login Upstash Redis Interactions**: Real-time page views (`/api/views`), anonymous likes (`/api/likes`), and no-login comments (`/api/comments`) with honeypot + IP rate-limit protection.
- **Indie Builder Portfolio (`/tools` & `/now`)**: Dedicated landing, privacy, support, and terms pages for 9 shipped iOS/macOS/Web apps, plus curated Agent Skills, MCP servers, and a live `/now` snapshot.
- **SEO, RSS & AI-Native Endpoints**: Dynamic OG image route (`/og`), RSS (`/feed.xml`), XML sitemap (`/sitemap.xml`), and `/llms.txt` index for LLM crawlers.

---

## Architecture

```mermaid
flowchart LR
  A["Markdown / MDX Posts (src/content/blog)"] --> B["Next.js 16 App Router (SSG + API Routes)"]
  B --> C["Upstash Redis (Views · Likes · Comments · Newsletter)"]
  B --> D["Resend API (Newsletter Delivery)"]
  B --> E["Vercel Edge / CDN (talljack.me)"]
```

---

## Quick Start

**Requirements**: Node.js `22.x` (`package.json` `engines.node`)

```bash
git clone https://github.com/Talljack/blog.git
cd blog
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

```bash
# Type-check & production build
npm run type-check
npm run build

# End-to-end tests (Playwright)
npm test
```

---

## Environment Variables & Publishing

<details>
<summary>Expand environment variables, frontmatter schema &amp; Vercel deployment</summary>

### Environment Variables (`.env.local`)

| Variable                                         | Required | Purpose                                                                       |
| :----------------------------------------------- | :------: | :---------------------------------------------------------------------------- |
| `KV_REST_API_URL` / `UPSTASH_REDIS_REST_URL`     | Optional | Upstash Redis endpoint for views, likes, comments, and newsletter subscribers |
| `KV_REST_API_TOKEN` / `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token                                                      |
| `RESEND_API_KEY`                                 | Optional | Resend API key for newsletter delivery (`npm run newsletter:send`)            |
| `SITE_URL`                                       | Optional | Canonical production URL (defaults to `https://talljack.me`)                  |
| `NEXT_PUBLIC_ENABLE_RSS`                         | Optional | Set `true` to display RSS icon in header                                      |

### Creating a New Post

Add a `.md` or `.mdx` file under `src/content/blog/`:

```markdown
---
title: 'Post Title'
description: 'Concise summary for cards and SEO'
date: '2026-12-16'
category: 'AI 实践'
series: '从零到 AI Agent'
seriesOrder: 1
tags: ['AI', 'Engineering']
featured: false
author: 'Talljack'
---
```

### Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Connect an **Upstash Redis** integration (auto-injects `KV_REST_API_URL` & `KV_REST_API_TOKEN`).
3. Deploy — `next build` pre-renders all static blog, tag, and app landing routes automatically.

</details>

---

## Project Structure

```text
src/
├── app/                # App Router pages (/blog, /tools, /now, /about, app routes, /api/*)
├── components/         # Header, CommandPalette, BlogExplorer, Comments, LikeButton, TOC
├── content/blog/       # Markdown / MDX blog posts
├── data/               # apps.ts (9 indie apps) & projects.ts (open-source tools)
└── lib/                # blog.ts (parser & sorting), config.ts, redis.ts
```

---

## License

[MIT](./LICENSE) © 2026 [Talljack](https://github.com/Talljack)
