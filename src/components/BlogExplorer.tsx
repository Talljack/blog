'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { BookOpen, Clock, Flame, FolderOpen, X } from 'lucide-react'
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
  const [activeCategory, setActiveCategory] = useState('')
  const [activeSeries, setActiveSeries] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [viewsMap, setViewsMap] = useState<Record<string, number> | null>(null)
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest')

  // 客户端同步 ?category= / ?series= / ?q= 查询参数（不阻塞 /blog 静态 SSR 首屏输出）
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search)
      setActiveCategory(params.get('category') || '')
      setActiveSeries(params.get('series') || '')
      setActiveQuery((params.get('q') || '').trim())
    }
    syncFromUrl()
    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [])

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

  const updateFilter = (next: {
    category?: string
    series?: string
    q?: string
  }) => {
    const nextCategory = next.category || ''
    const nextSeries = next.series || ''
    const nextQuery = (next.q || '').trim()
    setActiveCategory(nextCategory)
    setActiveSeries(nextSeries)
    setActiveQuery(nextQuery)
    const params = new URLSearchParams()
    if (nextCategory) params.set('category', nextCategory)
    if (nextSeries) params.set('series', nextSeries)
    if (nextQuery) params.set('q', nextQuery)
    const qs = params.toString()
    window.history.pushState(null, '', qs ? `/blog?${qs}` : '/blog')
  }

  const topPopularPosts = useMemo(() => {
    return [...posts]
      .sort((a, b) => {
        const va = viewsMap?.[a.slug] ?? 0
        const vb = viewsMap?.[b.slug] ?? 0
        if (vb !== va) return vb - va
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      })
      .slice(0, 5)
  }, [posts, viewsMap])

  const filteredPosts = useMemo(() => {
    let list: BlogPostMeta[]
    if (activeSeries) {
      const target = seriesList.find(s => s.name === activeSeries)
      list = target
        ? [...target.posts]
        : posts.filter(p => p.series === activeSeries)
    } else if (activeCategory) {
      list = posts.filter(p => p.category === activeCategory)
    } else {
      list = [...posts]
    }

    if (activeQuery) {
      const needle = activeQuery.toLowerCase()
      list = list.filter(
        p =>
          p.title.toLowerCase().includes(needle) ||
          (p.description || '').toLowerCase().includes(needle) ||
          (p.category || '').toLowerCase().includes(needle) ||
          (p.series || '').toLowerCase().includes(needle) ||
          (p.tags || []).some(t => t.toLowerCase().includes(needle))
      )
    }

    if (sortBy === 'popular') {
      return [...list].sort((a, b) => {
        const va = viewsMap?.[a.slug] ?? 0
        const vb = viewsMap?.[b.slug] ?? 0
        if (vb !== va) return vb - va
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      })
    }

    return list
  }, [
    posts,
    seriesList,
    activeCategory,
    activeSeries,
    activeQuery,
    sortBy,
    viewsMap,
  ])

  return (
    <div>
      {/* 主题分类 Tabs */}
      {categories.length > 0 && (
        <div className='mb-6'>
          <div className='mb-3 flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400'>
            <FolderOpen className='h-3.5 w-3.5' />
            <span>主题分类</span>
          </div>
          <div className='flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={() => updateFilter({})}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                !activeCategory && !activeSeries
                  ? 'border-stone-950 bg-stone-950 font-medium text-white dark:border-lime-300 dark:bg-lime-300 dark:text-stone-950'
                  : 'border-stone-200/90 bg-transparent text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/25 dark:hover:text-stone-100'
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
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    isActive
                      ? 'border-stone-950 bg-stone-950 font-medium text-white dark:border-lime-300 dark:bg-lime-300 dark:text-stone-950'
                      : 'border-stone-200/90 bg-transparent text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/25 dark:hover:text-stone-100'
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
        <div className='mb-8 border-b border-stone-200/80 pb-7 dark:border-white/10'>
          <div className='mb-3 flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400'>
            <BookOpen className='h-3.5 w-3.5' />
            <span>系列专栏</span>
          </div>
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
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
                  className={`rounded-xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-lime-500/80 bg-lime-50/70 shadow-sm dark:border-lime-400/50 dark:bg-lime-950/30'
                      : 'border-stone-200/80 bg-stone-50/70 hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className='mb-1.5 flex items-center justify-between gap-2'>
                    <span className='heading-font truncate text-sm font-semibold text-stone-950 dark:text-stone-100'>
                      {series.name}
                    </span>
                    <span
                      className={`code-font shrink-0 rounded-full px-2 py-0.5 text-[11px] ${
                        isActive
                          ? 'bg-lime-200/80 font-medium text-lime-950 dark:bg-lime-400/20 dark:text-lime-300'
                          : 'bg-stone-200/70 text-stone-600 dark:bg-white/10 dark:text-stone-300'
                      }`}
                    >
                      已更 {series.count} 篇
                    </span>
                  </div>
                  {latestPost && (
                    <p className='line-clamp-1 text-xs text-stone-500 dark:text-stone-400'>
                      最新：{latestPost.title}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 热门阅读 Top 5（仅当头部文章累计阅读达到阈值后展示，避免冷启动小数字） */}
      {!activeCategory &&
        !activeSeries &&
        topPopularPosts.length > 0 &&
        viewsMap !== null &&
        (viewsMap[topPopularPosts[0].slug] ?? 0) >= 100 && (
          <div className='mb-8 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.025]'>
            <div className='mb-3 flex items-center justify-between gap-2'>
              <div className='flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200'>
                <Flame className='h-3.5 w-3.5 text-lime-600 dark:text-lime-400' />
                <span>热门阅读 Top {topPopularPosts.length}</span>
              </div>
              <span className='code-font text-[10px] tracking-[0.12em] text-stone-400 dark:text-stone-500'>
                MOST READ
              </span>
            </div>
            <ol className='divide-y divide-stone-200/70 dark:divide-white/10'>
              {topPopularPosts.map((post, idx) => {
                const views = viewsMap ? (viewsMap[post.slug] ?? 0) : null
                return (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className='group flex items-center justify-between gap-3 py-2.5 transition-colors'
                    >
                      <div className='flex min-w-0 items-baseline gap-3'>
                        <span
                          className={`code-font w-5 shrink-0 text-xs font-semibold tabular-nums ${
                            idx < 3
                              ? 'text-lime-700 dark:text-lime-400'
                              : 'text-stone-400 dark:text-stone-500'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className='truncate text-sm font-medium text-stone-800 transition-colors group-hover:text-lime-700 dark:text-stone-200 dark:group-hover:text-lime-300'>
                          {post.title}
                        </span>
                      </div>
                      <span className='code-font shrink-0 text-[11px] tabular-nums text-stone-400 dark:text-stone-500'>
                        {views !== null
                          ? `${views.toLocaleString()} 阅读`
                          : '—'}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        )}

      {/* 当前筛选提示 + 排序切换 */}
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        {activeCategory || activeSeries || activeQuery ? (
          <div className='flex flex-1 items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-stone-50/80 px-3 py-1.5 text-xs text-stone-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-300'>
            <span>
              {activeSeries
                ? `系列专栏「${activeSeries}」· 共 ${filteredPosts.length} 篇`
                : activeCategory
                  ? `主题「${activeCategory}」· 共 ${filteredPosts.length} 篇`
                  : `搜索「${activeQuery}」· 共 ${filteredPosts.length} 篇`}
            </span>
            <button
              type='button'
              onClick={() => updateFilter({})}
              aria-label='清除筛选'
              className='inline-flex items-center gap-1 text-stone-500 transition-colors hover:text-stone-900 dark:hover:text-stone-100'
            >
              <X className='h-3.5 w-3.5' />
              <span>全部</span>
            </button>
          </div>
        ) : (
          <span className='text-xs font-medium text-stone-500 dark:text-stone-400'>
            全部文章（{filteredPosts.length}）
          </span>
        )}

        <div
          className='inline-flex items-center rounded-lg border border-stone-200/80 bg-stone-100/70 p-0.5 text-xs dark:border-white/10 dark:bg-white/[0.04]'
          role='group'
          aria-label='文章排序方式'
        >
          <button
            type='button'
            onClick={() => setSortBy('latest')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
              sortBy === 'latest'
                ? 'bg-white text-stone-950 shadow-sm dark:bg-stone-800 dark:text-stone-100'
                : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <Clock className='h-3 w-3' />
            {activeSeries ? '按章节' : '最新'}
          </button>
          <button
            type='button'
            onClick={() => setSortBy('popular')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
              sortBy === 'popular'
                ? 'bg-white text-stone-950 shadow-sm dark:bg-lime-300 dark:text-stone-950'
                : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <Flame className='h-3 w-3' />
            热门
          </button>
        </div>
      </div>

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
                onSelectCategory={cat => updateFilter({ category: cat })}
                onSelectSeries={ser => updateFilter({ series: ser })}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className='py-12 text-center'>
          <p className='text-sm text-stone-500 dark:text-stone-400'>
            当前筛选条件下暂无文章。
          </p>
        </section>
      )}
    </div>
  )
}
