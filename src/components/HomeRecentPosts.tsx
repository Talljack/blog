'use client'

import { useEffect, useState } from 'react'
import BlogCard from './BlogCard'
import type { BlogPostMeta } from '@/lib/blog'

interface HomeRecentPostsProps {
  posts: BlogPostMeta[]
}

export default function HomeRecentPosts({ posts }: HomeRecentPostsProps) {
  const [viewsMap, setViewsMap] = useState<Record<string, number> | undefined>(
    undefined
  )

  useEffect(() => {
    let active = true
    fetch('/api/views')
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!active || !json?.data) return
        const next: Record<string, number> = {}
        for (const [key, value] of Object.entries(json.data)) {
          if (typeof value === 'number') {
            next[key] = value
          }
        }
        setViewsMap(next)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <div className='space-y-0'>
      {posts.map(post => (
        <BlogCard
          key={post.slug}
          post={post}
          showDescription
          initialViews={viewsMap ? (viewsMap[post.slug] ?? 0) : undefined}
        />
      ))}
    </div>
  )
}
