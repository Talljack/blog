import { NextRequest, NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'
import { rateLimit } from '@/lib/security'

const SLUG_REGEX = /^[a-zA-Z0-9_-]{1,120}$/
const likesRateLimit = rateLimit({ maxRequests: 20, windowMs: 60 * 1000 })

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
      return NextResponse.json({
        success: true,
        data: { slug, likes: 0, storage: 'fallback' },
      })
    }

    const raw = await redis.get<number | string>(`post:likes:${slug}`)
    const likes =
      typeof raw === 'number' ? raw : parseInt(String(raw || '0'), 10) || 0

    return NextResponse.json(
      {
        success: true,
        data: { slug, likes, storage: 'redis' },
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  } catch (error) {
    console.error('Failed to fetch likes:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch likes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const limitResult = likesRateLimit(request)
  if (!limitResult.allowed) {
    return NextResponse.json(
      { success: false, error: '请求过于频繁，请稍后再试' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const slug = typeof body?.slug === 'string' ? body.slug : ''
    if (!slug || !SLUG_REGEX.test(slug)) {
      return NextResponse.json(
        { success: false, error: 'Invalid slug' },
        { status: 400 }
      )
    }

    const rawDelta = typeof body?.count === 'number' ? body.count : 1
    const delta = Math.max(1, Math.min(5, Math.floor(rawDelta)))

    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json({
        success: true,
        data: { slug, likes: delta, storage: 'fallback' },
      })
    }

    const likes = await redis.incrby(`post:likes:${slug}`, delta)

    return NextResponse.json(
      {
        success: true,
        data: { slug, likes, storage: 'redis' },
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  } catch (error) {
    console.error('Failed to increment likes:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to increment likes' },
      { status: 500 }
    )
  }
}
