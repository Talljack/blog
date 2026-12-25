import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkToc from 'remark-toc'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeHighlight from 'rehype-highlight'
import rehypeKatex from 'rehype-katex'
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
  wordCount: number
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
  wordCount: number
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

function calculateReadingStats(content: string): {
  wordCount: number
  readTime: number
} {
  const codeBlocks = content.match(/```[\s\S]*?```/g) || []
  const codeLines = codeBlocks.reduce((sum, block) => {
    const lines = block.split('\n').slice(1, -1)
    return sum + lines.filter(line => line.trim().length > 0).length
  }, 0)

  const plainText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|]/g, ' ')

  const chineseChars = (plainText.match(/[\u4e00-\u9fff]/g) || []).length
  const englishWords = (
    plainText.replace(/[\u4e00-\u9fff]/g, ' ').match(/[a-zA-Z0-9]+/g) || []
  ).length

  const wordCount = chineseChars + englishWords
  const minutes = chineseChars / 450 + englishWords / 250 + codeLines / 80
  return {
    wordCount,
    readTime: Math.max(1, Math.ceil(minutes)),
  }
}

function enhanceContentImages(htmlContent: string): string {
  const dom = new JSDOM(htmlContent)
  const document = dom.window.document
  const images = document.querySelectorAll('img')

  images.forEach(img => {
    if (!img.getAttribute('loading')) {
      img.setAttribute('loading', 'lazy')
    }
    img.setAttribute('decoding', 'async')

    const src = img.getAttribute('src') || ''
    if (
      src.startsWith('/') &&
      !img.getAttribute('width') &&
      !img.getAttribute('height')
    ) {
      const dims = getLocalImageDimensions(src)
      if (dims) {
        img.setAttribute('width', String(dims.width))
        img.setAttribute('height', String(dims.height))
      }
    }

    // 将形如 `![alt](url)\n_图 1：图注_` 的段落升级为语义化 <figure> + <figcaption>
    const parent = img.parentElement
    if (parent && parent.tagName === 'P') {
      const significantChildren = Array.from(parent.childNodes).filter(node => {
        if (node.nodeType === 3) {
          return (node.textContent || '').trim().length > 0
        }
        if (node.nodeType === 1) {
          return (node as Element).tagName !== 'BR'
        }
        return false
      })
      if (
        significantChildren.length === 2 &&
        significantChildren[0] === img &&
        significantChildren[1].nodeType === 1 &&
        (significantChildren[1] as Element).tagName === 'EM'
      ) {
        const em = significantChildren[1] as Element
        const figure = document.createElement('figure')
        figure.className = 'prose-figure'
        const figcaption = document.createElement('figcaption')
        figcaption.innerHTML = em.innerHTML
        figure.appendChild(img.cloneNode(true))
        figure.appendChild(figcaption)
        parent.replaceWith(figure)
      }
    }
  })

  // 为表格包裹响应式横向滚动容器，避免 390px 移动端窄屏挤压列宽
  const tables = document.querySelectorAll('table')
  tables.forEach(table => {
    const parent = table.parentElement
    if (parent && parent.classList.contains('prose-table-wrap')) return
    const wrapper = document.createElement('div')
    wrapper.className = 'prose-table-wrap'
    table.replaceWith(wrapper)
    wrapper.appendChild(table)
  })

  return document.body.innerHTML
}

function getLocalImageDimensions(
  publicSrc: string
): { width: number; height: number } | null {
  try {
    const filePath = path.join(
      process.cwd(),
      'public',
      publicSrc.replace(/^\//, '')
    )
    if (!fs.existsSync(filePath)) return null
    const buf = fs.readFileSync(filePath)

    // PNG header
    if (
      buf.length >= 24 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    ) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    }

    // WebP header (VP8X / VP8 / VP8L)
    if (
      buf.length >= 30 &&
      buf.toString('ascii', 0, 4) === 'RIFF' &&
      buf.toString('ascii', 8, 12) === 'WEBP'
    ) {
      const chunk = buf.toString('ascii', 12, 16)
      if (chunk === 'VP8X' && buf.length >= 30) {
        const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16))
        const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16))
        return { width, height }
      }
      if (chunk === 'VP8 ' && buf.length >= 30) {
        const width = buf.readUInt16LE(26) & 0x3fff
        const height = buf.readUInt16LE(28) & 0x3fff
        return { width, height }
      }
      if (chunk === 'VP8L' && buf.length >= 25) {
        const b0 = buf[21]
        const b1 = buf[22]
        const b2 = buf[23]
        const b3 = buf[24]
        const width = 1 + (((b1 & 0x3f) << 8) | b0)
        const height =
          1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6))
        return { width, height }
      }
    }

    // JPEG SOF0/SOF2
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2
      while (offset + 9 < buf.length) {
        if (buf[offset] !== 0xff) break
        const marker = buf[offset + 1]
        const size = buf.readUInt16BE(offset + 2)
        if (marker === 0xc0 || marker === 0xc2) {
          return {
            height: buf.readUInt16BE(offset + 5),
            width: buf.readUInt16BE(offset + 7),
          }
        }
        offset += 2 + size
      }
    }
  } catch {
    return null
  }
  return null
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
        const { wordCount, readTime } = calculateReadingStats(content)

        return {
          slug,
          title: data.title || slug,
          date: data.date || new Date().toISOString(),
          description: data.description || '',
          readTime,
          wordCount,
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
      .use(remarkMath)
      .use(remarkToc, { heading: '目录', tight: true })
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeSlug)
      .use(rehypeAutolinkHeadings, {
        behavior: 'wrap',
        properties: {
          className: ['anchor-link'],
        },
      })
      .use(rehypeKatex, { strict: false })
      .use(rehypeHighlight, { detect: true, ignoreMissing: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(content)

    const contentHtml = enhanceContentImages(processedContent.toString())
    const tableOfContents = extractTableOfContents(contentHtml)
    const { wordCount, readTime } = calculateReadingStats(content)

    return {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      description: data.description || '',
      content: contentHtml,
      rawContent: content,
      readTime,
      wordCount,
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

  const results: BlogPostMeta[] = []
  const picked = new Set<string>([currentSlug])

  // 若属于系列专栏，优先按确定性章节顺序推荐：先下一篇(们)，再就近前序篇
  if (current.series) {
    const seriesPeers = allPosts
      .filter(p => p.series === current.series && p.slug !== currentSlug)
      .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0))

    const currentOrder = current.seriesOrder ?? 0
    const nextInSeries = seriesPeers.filter(
      p => (p.seriesOrder ?? 0) > currentOrder
    )
    const prevInSeries = seriesPeers
      .filter(p => (p.seriesOrder ?? 0) < currentOrder)
      .reverse()

    for (const post of [...nextInSeries, ...prevInSeries]) {
      if (results.length >= limit) break
      results.push(post)
      picked.add(post.slug)
    }
  }

  if (results.length >= limit) return results

  const currentTags = new Set(current.tags || [])
  const remaining = allPosts
    .filter(p => !picked.has(p.slug))
    .map(post => {
      let score = 0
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
    .slice(0, limit - results.length)
    .map(item => item.post)

  return [...results, ...remaining]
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

export interface SearchablePost extends BlogPostMeta {
  content: string
}

export async function getSearchablePosts(): Promise<SearchablePost[]> {
  ensurePostsDirectory()

  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.(md|mdx)$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)
      const { wordCount, readTime } = calculateReadingStats(content)

      const plainBody = content
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[#>*_~|`]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString(),
        description: data.description || '',
        content: plainBody,
        readTime,
        wordCount,
        tags: data.tags || [],
        category: data.category,
        series: data.series,
        seriesOrder:
          typeof data.seriesOrder === 'number' ? data.seriesOrder : undefined,
        author: data.author,
        featured: data.featured || false,
        newsletter: data.newsletter || false,
      } as SearchablePost
    })

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}
