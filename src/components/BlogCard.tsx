'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BlogPostMeta } from '@/lib/blog'
import { formatDateChinese } from '@/lib/utils'
import ViewCounter from './ViewCounter'

interface BlogCardProps {
  post: BlogPostMeta
  showDescription?: boolean
  initialViews?: number | null
  onSelectCategory?: (category: string) => void
  onSelectSeries?: (series: string) => void
}

export default function BlogCard({
  post,
  showDescription = true,
  initialViews,
  onSelectCategory,
  onSelectSeries,
}: BlogCardProps) {
  const [showAllTags, setShowAllTags] = useState(false)
  const visibleTags =
    showAllTags || !post.tags ? post.tags : post.tags.slice(0, 3)
  const hiddenTagCount =
    post.tags && !showAllTags ? Math.max(0, post.tags.length - 3) : 0

  return (
    <article className='group border-b border-stone-200/80 py-6 last:border-b-0 dark:border-white/10'>
      {(post.category || post.series || post.featured) && (
        <div className='mb-2 flex flex-wrap items-center gap-2'>
          {post.category && (
            <Link
              href={`/blog?category=${encodeURIComponent(post.category)}`}
              onClick={e => {
                if (
                  onSelectCategory &&
                  post.category &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.shiftKey &&
                  !e.altKey
                ) {
                  e.preventDefault()
                  onSelectCategory(post.category)
                }
              }}
              className='rounded-full border border-stone-200/80 bg-stone-100/80 px-2.5 py-0.5 text-[11px] font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-200/70 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:border-white/20 dark:hover:bg-white/[0.12]'
            >
              {post.category}
            </Link>
          )}
          {post.series && (
            <Link
              href={`/blog?series=${encodeURIComponent(post.series)}`}
              onClick={e => {
                if (
                  onSelectSeries &&
                  post.series &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.shiftKey &&
                  !e.altKey
                ) {
                  e.preventDefault()
                  onSelectSeries(post.series)
                }
              }}
              className='rounded-full border border-lime-300/70 bg-lime-100/75 px-2.5 py-0.5 text-[11px] font-medium text-lime-900 transition-colors hover:bg-lime-200/75 dark:border-lime-500/30 dark:bg-lime-950/50 dark:text-lime-300 dark:hover:bg-lime-900/60'
            >
              {post.series}
              {post.seriesOrder !== undefined
                ? ` · ${String(post.seriesOrder).padStart(2, '0')}`
                : ''}
            </Link>
          )}
          {post.featured && (
            <span className='rounded-full border border-amber-300/70 bg-amber-50/90 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300'>
              精选
            </span>
          )}
        </div>
      )}

      <h2 className='heading-font mb-2 text-lg font-semibold leading-snug tracking-[-0.012em] text-stone-950 dark:text-stone-100 sm:text-[1.15rem]'>
        <Link
          href={`/blog/${post.slug}`}
          className='transition-colors hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 dark:hover:text-lime-300'
        >
          {post.title}
        </Link>
      </h2>

      {showDescription && post.description && (
        <p className='mb-3.5 line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300'>
          {post.description}
        </p>
      )}

      <div className='flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-stone-400'>
        <time dateTime={post.date} className='tabular-nums'>
          {formatDateChinese(post.date)}
        </time>
        <span aria-hidden='true' className='text-stone-300 dark:text-stone-600'>
          ·
        </span>
        {post.readTime && (
          <>
            <span className='tabular-nums'>{post.readTime} 分钟阅读</span>
            <span
              aria-hidden='true'
              className='text-stone-300 dark:text-stone-600'
            >
              ·
            </span>
          </>
        )}
        <span className='tabular-nums'>
          约 {post.wordCount.toLocaleString()} 字
        </span>
        <ViewCounter
          slug={post.slug}
          increment={false}
          initialViews={initialViews}
          showLeadingDot={true}
        />
      </div>

      {visibleTags && visibleTags.length > 0 && (
        <div className='mt-2.5 flex flex-wrap items-center gap-1.5'>
          {visibleTags.map(tag => (
            <Link
              key={tag}
              href={`/tag/${encodeURIComponent(tag)}`}
              className='inline-flex items-center rounded-md bg-stone-100/90 px-2 py-0.5 text-xs text-stone-600 transition-colors hover:bg-stone-200/80 hover:text-stone-950 dark:bg-white/[0.05] dark:text-stone-400 dark:hover:bg-white/[0.1] dark:hover:text-stone-100'
            >
              {tag}
            </Link>
          ))}
          {hiddenTagCount > 0 && (
            <button
              type='button'
              onClick={() => setShowAllTags(true)}
              aria-expanded={showAllTags}
              aria-label={`展开其余 ${hiddenTagCount} 个标签`}
              className='code-font inline-flex items-center rounded-md border border-stone-200/80 bg-transparent px-2 py-0.5 text-[11px] text-stone-500 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-stone-200'
            >
              +{hiddenTagCount}
            </button>
          )}
        </div>
      )}
    </article>
  )
}
