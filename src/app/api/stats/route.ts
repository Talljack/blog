import { NextRequest, NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'
import type { BlogComment } from '@/app/api/comments/route'

const SLUG_REGEX = /^[a-zA-Z0-9_-]{1,120}$/

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug')
  if (!slug || !SLUG_REGEX.test(slug)) {
    return NextResponse.json(
      { success: false, error: 'Invalid slug' },
      { status: 400 }
    )
  }

  try {
    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json(
        {
          success: true,
          data: {
            slug,
            views: 0,
            likes: 0,
            comments: [] as BlogComment[],
          },
        },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300',
          },
        }
      )
    }

    const pipeline = redis.pipeline()
    pipeline.get(`blog:views:${slug}`)
    pipeline.get(`post:likes:${slug}`)
    pipeline.lrange(`post:comments:${slug}`, 0, 99)
    const [rawViews, rawLikes, rawComments] = await pipeline.exec()

    const views =
      typeof rawViews === 'number'
        ? rawViews
        : parseInt(String(rawViews || '0'), 10) || 0
    const likes =
      typeof rawLikes === 'number'
        ? rawLikes
        : parseInt(String(rawLikes || '0'), 10) || 0

    const comments: BlogComment[] = []
    if (Array.isArray(rawComments)) {
      for (const item of rawComments) {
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
    }

    return NextResponse.json(
      {
        success: true,
        data: { slug, views, likes, comments },
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300',
        },
      }
    )
  } catch (error) {
    console.error('Failed to fetch combined post stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
