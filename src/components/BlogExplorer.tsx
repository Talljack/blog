'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { BookOpen, FolderOpen, X } from 'lucide-react'
import BlogCard from '@/components/BlogCard'
import type { BlogPostMeta, CategorySummary, SeriesSummary } from '@/lib/blog'

interface BlogExplorerProps {
  posts: BlogPostMeta[]
  categories: CategorySummary[]
  seriesList: SeriesSummary[]
}

export default function BlogExplorer({
  posts,
  categories,
  seriesList,
}: BlogExplorerProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const activeCategory = searchParams.get('category') || ''
  const activeSeries = searchParams.get('series') || ''
  const [viewsMap, setViewsMap] = useState<Record<string, number> | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/views')
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (cancelled || !json) return
        const data = json.success && json.data ? json.data : json
        if (data && typeof data === 'object') {
          const map: Record<string, number> = {}
          Object.entries(data).forEach(([k, v]) => {
            if (typeof v === 'number') map[k] = v
          })
          setViewsMap(map)
        }
      })
      .catch(() => {
        if (!cancelled) setViewsMap({})
      })
    return () => {
      cancelled = true
    }
  }, [])

  const updateFilter = (next: { category?: string; series?: string }) => {
    const params = new URLSearchParams()
    if (next.category) params.set('category', next.category)
    if (next.series) params.set('series', next.series)
    const qs = params.toString()
    router.push(qs ? `/blog?${qs}` : '/blog', { scroll: false })
  }

  const filteredPosts = useMemo(() => {
    if (activeSeries) {
      const target = seriesList.find(s => s.name === activeSeries)
      if (target) return target.posts
      return posts.filter(p => p.series === activeSeries)
    }
    if (activeCategory) {
      return posts.filter(p => p.category === activeCategory)
    }
    return posts
  }, [posts, seriesList, activeCategory, activeSeries])

  return (
    <div>
      {/* 主题分类 Tabs */}
      {categories.length > 0 && (
        <div className='mb-6'>
          <div className='flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 mb-3'>
            <FolderOpen className='w-3.5 h-3.5' />
            <span>主题分类</span>
          </div>
          <div className='flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={() => updateFilter({})}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                !activeCategory && !activeSeries
                  ? 'bg-stone-950 text-white border-stone-950 dark:bg-lime-300 dark:text-stone-950 dark:border-lime-300 font-medium'
                  : 'bg-transparent text-stone-600 dark:text-stone-400 border-stone-200 dark:border-white/10 hover:border-stone-400 dark:hover:border-white/25'
              }`}
            >
              全部 ({posts.length})
            </button>
            {categories.map(cat => {
              const isActive = activeCategory === cat.name && !activeSeries
              return (
                <button
                  key={cat.name}
                  type='button'
                  onClick={() =>
                    updateFilter(isActive ? {} : { category: cat.name })
                  }
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    isActive
                      ? 'bg-stone-950 text-white border-stone-950 dark:bg-lime-300 dark:text-stone-950 dark:border-lime-300 font-medium'
                      : 'bg-transparent text-stone-600 dark:text-stone-400 border-stone-200 dark:border-white/10 hover:border-stone-400 dark:hover:border-white/25'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 系列专栏卡片 */}
      {seriesList.length > 0 && (
        <div className='mb-8 pb-6 border-b border-gray-200 dark:border-gray-800'>
          <div className='flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 mb-3'>
            <BookOpen className='w-3.5 h-3.5' />
            <span>系列专栏</span>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {seriesList.map(series => {
              const isActive = activeSeries === series.name
              const latestPost = series.posts[series.posts.length - 1]
              return (
                <button
                  key={series.name}
                  type='button'
                  onClick={() =>
                    updateFilter(isActive ? {} : { series: series.name })
                  }
                  className={`text-left p-3.5 rounded-xl border transition-all ${
                    isActive
                      ? 'border-gray-900 dark:border-gray-200 bg-gray-50 dark:bg-gray-900/60'
                      : 'border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'
                  }`}
                >
                  <div className='flex items-center justify-between gap-2 mb-1'>
                    <span className='heading-font text-sm font-semibold text-gray-900 dark:text-gray-100 truncate'>
                      {series.name}
                    </span>
                    <span className='text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 shrink-0'>
                      已更 {series.count} 篇
                    </span>
                  </div>
                  {latestPost && (
                    <p className='text-xs text-gray-500 dark:text-gray-400 line-clamp-1'>
                      最新：{latestPost.title}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 当前筛选提示 */}
      {(activeCategory || activeSeries) && (
        <div className='flex items-center justify-between mb-4 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-lg px-3 py-2'>
          <span>
            {activeSeries
              ? `系列专栏「${activeSeries}」· 按章节正序共 ${filteredPosts.length} 篇`
              : `主题「${activeCategory}」· 共 ${filteredPosts.length} 篇`}
          </span>
          <button
            type='button'
            onClick={() => updateFilter({})}
            aria-label='清除筛选'
            className='inline-flex items-center gap-1 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors'
          >
            <X className='w-3.5 h-3.5' />
            <span>全部</span>
          </button>
        </div>
      )}

      {/* 文章列表 */}
      {filteredPosts.length > 0 ? (
        <section>
          <div className='space-y-0'>
            {filteredPosts.map(post => (
              <BlogCard
                key={post.slug}
                post={post}
                showDescription={true}
                initialViews={viewsMap ? (viewsMap[post.slug] ?? 0) : null}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className='text-center py-12'>
          <p className='text-gray-500 dark:text-gray-400 text-sm'>
            当前筛选条件下暂无文章。
          </p>
        </section>
      )}
    </div>
  )
}
