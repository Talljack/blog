import { NextRequest, NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'

const SLUG_REGEX = /^[a-zA-Z0-9_-]{1,120}$/

export interface BlogComment {
  id: string
  author: string
  content: string
  createdAt: string
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug')
  if (!slug || !SLUG_REGEX.test(slug)) {
    return NextResponse.json(
      { success: false, error: '无效的文章标识' },
      { status: 400 }
    )
  }

  try {
    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json({
        success: true,
        data: { comments: [] as BlogComment[] },
      })
    }

    const rawItems = await redis.lrange(`post:comments:${slug}`, 0, 99)
    const comments: BlogComment[] = []

    for (const item of rawItems) {
      try {
        const parsed =
          typeof item === 'string'
            ? (JSON.parse(item) as BlogComment)
            : (item as BlogComment)
        if (parsed?.id && parsed?.author && parsed?.content) {
          comments.push(parsed)
        }
      } catch {
        // skip malformed entries
      }
    }

    return NextResponse.json(
      { success: true, data: { comments } },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    )
  } catch (error) {
    console.error('Failed to fetch comments:', error)
    return NextResponse.json(
      { success: false, error: '获取评论失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Honeypot field for bot filtering
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        data: {
          comment: {
            id: 'ignored',
            author: 'Reader',
            content: '',
            createdAt: new Date().toISOString(),
          },
        },
      })
    }

    const slug = typeof body?.slug === 'string' ? body.slug.trim() : ''
    const author = typeof body?.author === 'string' ? body.author.trim() : ''
    const content = typeof body?.content === 'string' ? body.content.trim() : ''

    if (!slug || !SLUG_REGEX.test(slug)) {
      return NextResponse.json(
        { success: false, error: '无效的文章标识' },
        { status: 400 }
      )
    }

    if (author.length < 1 || author.length > 30) {
      return NextResponse.json(
        { success: false, error: '请输入 1–30 字的昵称' },
        { status: 400 }
      )
    }

    if (content.length < 2 || content.length > 1000) {
      return NextResponse.json(
        { success: false, error: '评论内容需在 2–1000 字之间' },
        { status: 400 }
      )
    }

    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json(
        { success: false, error: '评论存储服务暂未配置' },
        { status: 503 }
      )
    }

    // Simple per-IP rate limit (1 comment per 20 seconds)
    const ip = getClientIp(request)
    const rateKey = `rate:comment:${ip}`
    const limited = await redis.get(rateKey)
    if (limited) {
      return NextResponse.json(
        { success: false, error: '发送太频繁了，请 20 秒后再试' },
        { status: 429 }
      )
    }

    const comment: BlogComment = {
      id: crypto.randomUUID(),
      author,
      content,
      createdAt: new Date().toISOString(),
    }

    const listKey = `post:comments:${slug}`
    await redis.lpush(listKey, JSON.stringify(comment))
    await redis.ltrim(listKey, 0, 199)
    await redis.set(rateKey, '1', { ex: 20 })

    return NextResponse.json(
      { success: true, data: { comment } },
      { status: 201, headers: { 'Cache-Control': 'no-store, max-age=0' } }
    )
  } catch (error) {
    console.error('Failed to post comment:', error)
    return NextResponse.json(
      { success: false, error: '提交评论失败，请稍后重试' },
      { status: 500 }
    )
  }
}
