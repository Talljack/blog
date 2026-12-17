<div align="center">
  <h1>talljack.me</h1>
  <p><strong>基于 Next.js 16 与 React 19 构建的独立开发者个人博客、产品作品集与免登录 Upstash Redis 互动站点。</strong></p>

  <p>
    <a href="./README.md">English</a> | <strong>简体中文</strong>
  </p>

  <p>
    <a href="https://www.talljack.me"><img src="https://img.shields.io/badge/线上访问-talljack.me-bef264?labelColor=1c1917" alt="访问线上站点"></a>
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
      <img alt="talljack.me — 独立开发者博客与作品集" src="./docs/readme-hero-light.svg" width="100%">
    </picture>
  </a>
</p>

---

## 核心能力

- **长文专栏与阅读体验**：支持 Markdown / MDX、系列专栏（`series` + `seriesOrder`）、主题分类、标签页、自动目录（TOC）、阅读时长估算、相关推荐与一键 **复制 Markdown**。
- **热门榜单与全局搜索**：内置 **热门阅读 Top 5** 模块、`最新 / 热门` 切换以及 `⌘K` 全局命令面板，秒搜文章、工具与页面。
- **免登录 Upstash Redis 互动**：实时阅读量（`/api/views`）、点赞（`/api/likes`）与免登录评论区（`/api/comments`，含蜜罐与 IP 频率限制）。
- **独立开发作品集（`/tools` 与 `/now`）**：为 9 款 iOS / macOS / Web 产品提供独立落地页、隐私政策与支持页，整合 Agent Skills、MCP 与 `/now` 动态快照。
- **SEO、RSS 与 AI 友好端点**：内置动态 OG 图（`/og`）、RSS（`/feed.xml`）、站点地图（`/sitemap.xml`）及面向大模型爬虫的 `/llms.txt`。

---

## 系统架构

```mermaid
flowchart LR
  A["Markdown / MDX 文章 (src/content/blog)"] --> B["Next.js 16 App Router (SSG + API 路由)"]
  B --> C["Upstash Redis (阅读量 · 点赞 · 评论 · 订阅)"]
  B --> D["Resend API (邮件周刊投递)"]
  B --> E["Vercel 全球边缘节点 (talljack.me)"]
```

---

## 快速开始

**环境要求**：Node.js `22.x`（见 `package.json` 的 `engines.node`）

```bash
git clone https://github.com/Talljack/blog.git
cd blog
npm install
cp .env.example .env.local
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000) 即可本地预览。

```bash
# 类型检查与生产构建
npm run type-check
npm run build

# Playwright 端到端测试
npm test
```

---

## 环境变量与部署说明

<details>
<summary>展开查看环境变量表、文章 Frontmatter 规范与 Vercel 一键部署</summary>

### 环境变量（`.env.local`）

| 变量名                                           | 是否必填 | 说明                                                     |
| :----------------------------------------------- | :------: | :------------------------------------------------------- |
| `KV_REST_API_URL` / `UPSTASH_REDIS_REST_URL`     |   选填   | Upstash Redis 地址（驱动阅读量、点赞、评论与订阅持久化） |
| `KV_REST_API_TOKEN` / `UPSTASH_REDIS_REST_TOKEN` |   选填   | Upstash Redis 访问令牌                                   |
| `RESEND_API_KEY`                                 |   选填   | Resend 邮件发送密钥（配合 `npm run newsletter:send`）    |
| `SITE_URL`                                       |   选填   | 线上主域名（默认 `https://talljack.me`）                 |
| `NEXT_PUBLIC_ENABLE_RSS`                         |   选填   | 设为 `true` 在顶部导航展示 RSS 订阅图标                  |

### 新增博客文章

在 `src/content/blog/` 目录下创建 `.md` 或 `.mdx` 文件：

```markdown
---
title: '文章标题'
description: '用于列表卡片与 SEO 的精简摘要'
date: '2026-12-16'
category: 'AI 实践'
series: '从零到 AI Agent'
seriesOrder: 1
tags: ['AI', 'Engineering']
featured: false
author: 'Talljack'
---
```

### 部署到 Vercel

1. 在 [Vercel](https://vercel.com/new) 导入本仓库。
2. 关联 **Upstash Redis** 集成（自动注入 `KV_REST_API_URL` 与 `KV_REST_API_TOKEN`）。
3. 点击部署，`next build` 会自动预渲染全部博客、标签与独立应用落地页。

</details>

---

## 目录结构

```text
src/
├── app/                # App Router 页面（/blog、/tools、/now、/about、独立应用页与 /api/*）
├── components/         # Header、CommandPalette、BlogExplorer、Comments、LikeButton、TOC
├── content/blog/       # Markdown / MDX 博客正文
├── data/               # apps.ts（9 款独立应用）与 projects.ts（开源项目）
└── lib/                # blog.ts（解析与排序）、config.ts、redis.ts
```

---

## 开源协议

[MIT](./LICENSE) © 2026 [Talljack](https://github.com/Talljack)
