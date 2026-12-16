import { NextResponse } from 'next/server'
import { allApps } from '@/data/apps'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/config'

export const revalidate = 3600

export async function GET() {
  const posts = await getAllPosts()
  const baseUrl = siteConfig.url

  const lines: string[] = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Author: ${siteConfig.author.name}`,
    `GitHub: ${siteConfig.author.social.github}`,
    `X (Twitter): ${siteConfig.author.social.twitter}`,
    `Website: ${baseUrl}`,
    `RSS: ${baseUrl}/feed.xml`,
    '',
    '## Key Pages',
    `- [Home](${baseUrl}/): Overview of shipped apps, open-source projects, and recent writing`,
    `- [Tools](${baseUrl}/tools): Unified directory of all ${allApps.length} shipped apps, Agent Skills, MCP servers, and open-source tools`,
    `- [Apps](${baseUrl}/apps): All ${allApps.length} shipped iOS, macOS, watchOS, and Web apps`,
    `- [Blog](${baseUrl}/blog): Long-form engineering & AI articles, topic categories, and series columns`,
    `- [Now](${baseUrl}/now): What Talljack is currently learning, writing, and building`,
    `- [About](${baseUrl}/about): Bio, building principles, and contact`,
    '',
    `## Shipped Apps (${allApps.length})`,
    ...allApps.map(app => {
      const links = [
        `[Product Page](${baseUrl}${app.route})`,
        app.appStoreUrl ? `[App Store](${app.appStoreUrl})` : null,
        app.webUrl ? `[Web](${app.webUrl})` : null,
      ]
        .filter(Boolean)
        .join(' · ')
      return `- **${app.name}** (${app.platforms.join(', ')}): ${app.tagline} — ${links}`
    }),
    '',
    `## Blog Posts (${posts.length})`,
    ...posts.map(post => {
      const meta = [
        post.date,
        post.category ? `Category: ${post.category}` : null,
        post.series ? `Series: ${post.series}` : null,
      ]
        .filter(Boolean)
        .join(' · ')
      return `- [${post.title}](${baseUrl}/blog/${post.slug}) (${meta}): ${post.description}`
    }),
    '',
  ]

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
