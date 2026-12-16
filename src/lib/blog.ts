import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkToc from 'remark-toc'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeHighlight from 'rehype-highlight'
import rehypeStringify from 'rehype-stringify'
import { JSDOM } from 'jsdom'
import type { TableOfContentsItem } from '@/types/blog'

const postsDirectory = path.join(process.cwd(), 'src/content/blog')

export interface BlogPost {
  slug: string
  title: string
  date: string
  description: string
  content: string
  rawContent?: string
  readTime: number
  tags: string[]
  category?: string
  series?: string
  seriesOrder?: number
  author?: string
  featured?: boolean
  newsletter?: boolean // 是否发送到邮件订阅
  lastModified?: string
  tableOfContents?: TableOfContentsItem[]
}

export interface BlogPostMeta {
  slug: string
  title: string
  date: string
  description: string
  readTime: number
  tags: string[]
  category?: string
  series?: string
  seriesOrder?: number
  author?: string
  featured?: boolean
  newsletter?: boolean // 是否发送到邮件订阅
  lastModified?: string
}

export interface CategorySummary {
  name: string
  count: number
}

export interface SeriesSummary {
  name: string
  count: number
  latestDate: string
  posts: BlogPostMeta[]
}

function ensurePostsDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true })
  }
}

function calculateReadTime(content: string): number {
  const plainText = content.replace(/```[\s\S]*?```/g, ' ')
  const chineseChars = (plainText.match(/[\u4e00-\u9fff]/g) || []).length
  const englishWords = plainText
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const minutes = chineseChars / 350 + englishWords / 200
  return Math.max(1, Math.ceil(minutes))
}

function extractTableOfContents(
  htmlContent: string,
  maxDepth = 4
): TableOfContentsItem[] {
  const dom = new JSDOM(htmlContent)
  const document = dom.window.document
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6')

  const tocItems: TableOfContentsItem[] = []
  const stack: { item: TableOfContentsItem; level: number }[] = []

  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1))
    if (level > maxDepth) return

    let id = heading.id
    if (!id) {
      id =
        heading.textContent
          ?.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\u4e00-\u9fff-]/g, '') || `heading-${index}`
      heading.id = id
    }

    const title = heading.textContent || ''

    const tocItem: TableOfContentsItem = {
      id,
      title,
      level,
      children: [],
    }

    while (stack.length > 0 && stack[stack.length - 1].level >= level) {
      stack.pop()
    }

    if (stack.length === 0) {
      tocItems.push(tocItem)
    } else {
      const parent = stack[stack.length - 1].item
      parent.children = parent.children || []
      parent.children.push(tocItem)
    }

    stack.push({ item: tocItem, level })
  })

  return tocItems
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  ensurePostsDirectory()

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = await Promise.all(
    fileNames
      .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(async fileName => {
        const slug = fileName.replace(/\.(md|mdx)$/, '')
        const fullPath = path.join(postsDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || slug,
          date: data.date || new Date().toISOString(),
          description: data.description || '',
          readTime: calculateReadTime(content),
          tags: data.tags || [],
          category: data.category,
          series: data.series,
          seriesOrder:
            typeof data.seriesOrder === 'number' ? data.seriesOrder : undefined,
          author: data.author,
          featured: data.featured || false,
          newsletter: data.newsletter || false,
        } as BlogPostMeta
      })
  )

  return allPostsData.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1
    if (a.seriesOrder !== undefined && b.seriesOrder !== undefined) {
      return b.seriesOrder - a.seriesOrder
    }
    return b.slug.localeCompare(a.slug)
  })
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  ensurePostsDirectory()

  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    let fileContents: string

    if (fs.existsSync(fullPath)) {
      fileContents = fs.readFileSync(fullPath, 'utf8')
    } else {
      const fullPathMdx = path.join(postsDirectory, `${slug}.mdx`)
      if (fs.existsSync(fullPathMdx)) {
        fileContents = fs.readFileSync(fullPathMdx, 'utf8')
      } else {
        return null
      }
    }

    const { data, content } = matter(fileContents)

    const processedContent = await remark()
      .use(remarkGfm)
      .use(remarkToc, { heading: '目录', tight: true })
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeAutolinkHeadings, {
        behavior: 'wrap',
        properties: {
          className: ['anchor-link'],
        },
      })
      .use(rehypeHighlight, { detect: true, ignoreMissing: true })
      .use(rehypeStringify)
      .process(content)

    const contentHtml = processedContent.toString()
    const tableOfContents = extractTableOfContents(contentHtml)

    return {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      description: data.description || '',
      content: contentHtml,
      rawContent: content,
      readTime: calculateReadTime(content),
      tags: data.tags || [],
      category: data.category,
      series: data.series,
      seriesOrder:
        typeof data.seriesOrder === 'number' ? data.seriesOrder : undefined,
      author: data.author,
      featured: data.featured || false,
      newsletter: data.newsletter || false,
      tableOfContents,
    }
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error)
    return null
  }
}

export async function getFeaturedPosts(): Promise<BlogPostMeta[]> {
  const allPosts = await getAllPosts()
  return allPosts.filter(post => post.featured).slice(0, 3)
}

export async function getRelatedPosts(
  currentSlug: string,
  limit = 3
): Promise<BlogPostMeta[]> {
  const allPosts = await getAllPosts()
  const current = allPosts.find(p => p.slug === currentSlug)
  if (!current) return []

  const currentTags = new Set(current.tags || [])

  return allPosts
    .filter(p => p.slug !== currentSlug)
    .map(post => {
      let score = 0
      if (current.series && post.series === current.series) score += 4
      if (current.category && post.category === current.category) score += 3
      for (const tag of post.tags || []) {
        if (currentTags.has(tag)) score += 2
      }
      return { post, score }
    })
    .filter(item => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime()
    })
    .slice(0, limit)
    .map(item => item.post)
}

export async function getPostsByTag(tag: string): Promise<BlogPostMeta[]> {
  const allPosts = await getAllPosts()
  return allPosts.filter(post => post.tags.includes(tag))
}

export async function getAllTags(): Promise<string[]> {
  const allPosts = await getAllPosts()
  const tags = new Set<string>()
  allPosts.forEach(post => {
    post.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags).sort()
}

export async function getNewsletterPosts(): Promise<BlogPostMeta[]> {
  const allPosts = await getAllPosts()
  return allPosts.filter(post => post.newsletter === true)
}

export async function getAllCategories(): Promise<CategorySummary[]> {
  const allPosts = await getAllPosts()
  const counts = new Map<string, number>()
  allPosts.forEach(post => {
    if (post.category) {
      counts.set(post.category, (counts.get(post.category) || 0) + 1)
    }
  })
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
}

export async function getAllSeries(): Promise<SeriesSummary[]> {
  const allPosts = await getAllPosts()
  const grouped = new Map<string, BlogPostMeta[]>()
  allPosts.forEach(post => {
    if (post.series) {
      const list = grouped.get(post.series) || []
      list.push(post)
      grouped.set(post.series, list)
    }
  })

  return Array.from(grouped.entries())
    .map(([name, posts]) => {
      const sorted = [...posts].sort((a, b) => {
        if (a.seriesOrder !== undefined && b.seriesOrder !== undefined) {
          return a.seriesOrder - b.seriesOrder
        }
        return a.date < b.date ? -1 : 1
      })
      const latestDate = posts.reduce(
        (latest, p) => (p.date > latest ? p.date : latest),
        posts[0]?.date || ''
      )
      return {
        name,
        count: sorted.length,
        latestDate,
        posts: sorted,
      }
    })
    .sort((a, b) => (a.latestDate < b.latestDate ? 1 : -1))
}

export async function getSeriesPosts(
  seriesName: string
): Promise<BlogPostMeta[]> {
  const allSeries = await getAllSeries()
  return allSeries.find(s => s.name === seriesName)?.posts || []
}
