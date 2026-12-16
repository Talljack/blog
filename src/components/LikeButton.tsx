'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

const MAX_CLAPS_PER_USER = 5

interface LikeButtonProps {
  slug: string
  className?: string
}

export default function LikeButton({ slug, className = '' }: LikeButtonProps) {
  const [likes, setLikes] = useState<number | null>(null)
  const [userClaps, setUserClaps] = useState(0)
  const [isBumping, setIsBumping] = useState(false)

  useEffect(() => {
    let active = true

    fetch(`/api/likes?slug=${encodeURIComponent(slug)}`)
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!active) return
        if (typeof json?.data?.likes === 'number') {
          setLikes(json.data.likes)
        }
        try {
          const saved = parseInt(
            localStorage.getItem(`post:claps:${slug}`) || '0',
            10
          )
          if (!Number.isNaN(saved) && saved > 0) {
            setUserClaps(Math.min(saved, MAX_CLAPS_PER_USER))
          }
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [slug])

  const handleLike = async () => {
    if (userClaps >= MAX_CLAPS_PER_USER) return

    const nextUserClaps = userClaps + 1
    setUserClaps(nextUserClaps)
    setLikes(prev => (prev ?? 0) + 1)
    setIsBumping(true)
    setTimeout(() => setIsBumping(false), 220)

    try {
      localStorage.setItem(`post:claps:${slug}`, String(nextUserClaps))
    } catch {
      // ignore
    }

    try {
      const res = await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, count: 1 }),
      })
      if (res.ok) {
        const json = await res.json()
        if (typeof json?.data?.likes === 'number') {
          setLikes(json.data.likes)
        }
      }
    } catch {
      // optimistic UI already updated
    }
  }

  const hasLiked = userClaps > 0
  const reachedMax = userClaps >= MAX_CLAPS_PER_USER

  return (
    <button
      type='button'
      onClick={handleLike}
      disabled={reachedMax}
      aria-label={
        reachedMax
          ? `已赞 ${userClaps} 次`
          : `给文章点赞（当前 ${likes ?? 0} 次）`
      }
      title={
        reachedMax
          ? '感谢支持（每篇最多点赞 5 次）'
          : hasLiked
            ? `已赞 ${userClaps}/${MAX_CLAPS_PER_USER} 次，可继续点击`
            : '觉得有帮助？点个赞'
      }
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-all active:scale-95 ${
        hasLiked
          ? 'border-lime-400/70 bg-lime-100/70 text-lime-900 dark:border-lime-500/40 dark:bg-lime-950/50 dark:text-lime-300'
          : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-white/10 dark:text-stone-300 dark:hover:border-white/20 dark:hover:bg-white/[0.06]'
      } ${reachedMax ? 'cursor-default' : 'cursor-pointer'} ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-transform duration-200 ${
          isBumping ? 'scale-125' : 'scale-100'
        } ${hasLiked ? 'fill-lime-600 text-lime-600 dark:fill-lime-400 dark:text-lime-400' : ''}`}
      />
      <span className='tabular-nums'>{likes ?? '—'}</span>
    </button>
  )
}
