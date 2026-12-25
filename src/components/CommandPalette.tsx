'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import {
  AppWindow,
  ArrowRight,
  Blocks,
  Compass,
  FileText,
  Link2,
  Loader2,
  Moon,
  Rss,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { allApps } from '@/data/apps'
import { allToolkitItems } from '@/data/toolkit'
import { siteConfig } from '@/lib/config'

interface SearchPostResult {
  type: string
  title: string
  description?: string
  slug?: string
  url: string
}

interface PaletteItem {
  id: string
  group: '文章' | '应用' | '开源与 Skills' | '页面' | '快捷操作'
  title: string
  subtitle?: string
  icon: 'post' | 'app' | 'tool' | 'nav' | 'theme' | 'copy' | 'rss'
  action: () => void
}

export default function CommandPalette() {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [postResults, setPostResults] = useState<SearchPostResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedNotice, setCopiedNotice] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const closePalette = useCallback(() => {
    setOpen(false)
    setQuery('')
    setPostResults([])
    setActiveIndex(0)
  }, [])

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(prev => !prev)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Focus input when opened & lock body scroll
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Debounced article search via /api/search
  useEffect(() => {
    const trimmed = query.trim()
    if (!open || trimmed.length < 1) {
      setPostResults([])
      setIsSearching(false)
      return
    }

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setIsSearching(true)
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&type=posts&limit=6`,
          { signal: controller.signal }
        )
        if (!res.ok) return
        const data = await res.json()
        if (Array.isArray(data.results)) {
          setPostResults(
            data.results.filter((r: SearchPostResult) => r.type === 'post')
          )
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setPostResults([])
        }
      } finally {
        setIsSearching(false)
      }
    }, 180)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, open])

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase()
    const list: PaletteItem[] = []

    // 1. Matching blog posts (from API)
    for (const post of postResults) {
      list.push({
        id: `post-${post.slug || post.url}`,
        group: '文章',
        title: post.title,
        subtitle: post.description,
        icon: 'post',
        action: () => {
          closePalette()
          router.push(post.url)
        },
      })
    }

    // 2. Matching apps (instant client filter)
    const matchedApps = q
      ? allApps.filter(
          app =>
            app.name.toLowerCase().includes(q) ||
            app.tagline.toLowerCase().includes(q) ||
            app.slug.toLowerCase().includes(q) ||
            app.platforms.some(p => p.toLowerCase().includes(q))
        )
      : allApps.slice(0, 4)

    for (const app of matchedApps) {
      list.push({
        id: `app-${app.slug}`,
        group: '应用',
        title: app.name,
        subtitle: app.tagline,
        icon: 'app',
        action: () => {
          closePalette()
          router.push(app.route)
        },
      })
    }

    // 2.5 Matching Skills, MCP & Open-Source tools
    const matchedTools = q
      ? allToolkitItems
          .filter(
            tool =>
              tool.name.toLowerCase().includes(q) ||
              tool.tagline.toLowerCase().includes(q) ||
              tool.badge.toLowerCase().includes(q) ||
              tool.tags.some(t => t.toLowerCase().includes(q))
          )
          .slice(0, 6)
      : allToolkitItems.slice(0, 2)

    for (const tool of matchedTools) {
      list.push({
        id: `tool-${tool.id}`,
        group: '开源与 Skills',
        title: tool.name,
        subtitle: tool.tagline,
        icon: 'tool',
        action: () => {
          closePalette()
          window.open(tool.href, '_blank', 'noopener,noreferrer')
        },
      })
    }

    // 3. Quick navigation pages
    const navPages = [
      { name: '首页', href: '/', desc: 'Talljack 个人主页' },
      ...siteConfig.navigation.map(n => ({
        name: n.name,
        href: n.href,
        desc: n.href,
      })),
    ]
    const matchedNav = q
      ? navPages.filter(
          n =>
            n.name.toLowerCase().includes(q) || n.href.toLowerCase().includes(q)
        )
      : navPages

    for (const nav of matchedNav) {
      list.push({
        id: `nav-${nav.href}`,
        group: '页面',
        title: nav.name,
        subtitle: nav.desc,
        icon: 'nav',
        action: () => {
          closePalette()
          router.push(nav.href)
        },
      })
    }

    // 4. Quick actions
    const actions: PaletteItem[] = [
      {
        id: 'action-theme',
        group: '快捷操作',
        title: resolvedTheme === 'dark' ? '切换为浅色模式' : '切换为深色模式',
        subtitle: 'Light / Dark',
        icon: 'theme',
        action: () => {
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
          closePalette()
        },
      },
      {
        id: 'action-copy-url',
        group: '快捷操作',
        title: '复制当前页面链接',
        subtitle: typeof window !== 'undefined' ? window.location.pathname : '',
        icon: 'copy',
        action: () => {
          if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).catch(() => {})
            setCopiedNotice(true)
            setTimeout(() => setCopiedNotice(false), 1800)
          }
          closePalette()
        },
      },
      {
        id: 'action-rss',
        group: '快捷操作',
        title: '打开 RSS 订阅源',
        subtitle: '/feed.xml',
        icon: 'rss',
        action: () => {
          closePalette()
          window.open('/feed.xml', '_blank', 'noopener,noreferrer')
        },
      },
    ]

    const matchedActions = q
      ? actions.filter(
          a =>
            a.title.toLowerCase().includes(q) ||
            (a.subtitle || '').toLowerCase().includes(q)
        )
      : actions

    list.push(...matchedActions)

    return list
  }, [query, postResults, router, resolvedTheme, setTheme, closePalette])

  // Clamp active index when items change
  const safeActiveIndex =
    items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0

  // Keep active keyboard selection scrolled into view
  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.querySelector<HTMLElement>(
      '[data-palette-active="true"]'
    )
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [safeActiveIndex, open])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(prev => (items.length ? (prev + 1) % items.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(prev =>
        items.length ? (prev - 1 + items.length) % items.length : 0
      )
    } else if (e.key === 'Enter' && items[safeActiveIndex]) {
      e.preventDefault()
      items[safeActiveIndex].action()
    }
  }

  const renderIcon = (icon: PaletteItem['icon']) => {
    switch (icon) {
      case 'post':
        return (
          <FileText className='h-4 w-4 shrink-0 text-lime-600 dark:text-lime-400' />
        )
      case 'app':
        return (
          <AppWindow className='h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400' />
        )
      case 'tool':
        return (
          <Blocks className='h-4 w-4 shrink-0 text-lime-700 dark:text-lime-400' />
        )
      case 'nav':
        return (
          <Compass className='h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400' />
        )
      case 'theme':
        return resolvedTheme === 'dark' ? (
          <Sun className='h-4 w-4 shrink-0 text-amber-500' />
        ) : (
          <Moon className='h-4 w-4 shrink-0 text-stone-500' />
        )
      case 'copy':
        return (
          <Link2 className='h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400' />
        )
      case 'rss':
        return (
          <Rss className='h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400' />
        )
    }
  }

  // Group items preserving order
  const groups = useMemo(() => {
    const map = new Map<
      PaletteItem['group'],
      { item: PaletteItem; flatIndex: number }[]
    >()
    items.forEach((item, flatIndex) => {
      const existing = map.get(item.group) || []
      existing.push({ item, flatIndex })
      map.set(item.group, existing)
    })
    return Array.from(map.entries())
  }, [items])

  return (
    <>
      {/* Trigger button: compact pill on desktop, clean icon button on mobile */}
      <button
        type='button'
        onClick={() => setOpen(true)}
        aria-label='打开全局搜索命令面板 (⌘K)'
        title='搜索文章、应用与快捷命令 (⌘K)'
        className='inline-flex items-center gap-2 rounded-lg border border-stone-200/90 bg-white/80 px-2.5 py-1.5 text-xs text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-400 dark:hover:border-white/20 dark:hover:text-stone-100 sm:px-3'
      >
        <Search className='h-3.5 w-3.5 shrink-0' />
        <span className='hidden md:inline'>搜索文章、应用...</span>
        <kbd className='code-font hidden rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-500 dark:bg-white/10 dark:text-stone-400 sm:inline'>
          ⌘K
        </kbd>
      </button>

      {copiedNotice && (
        <span className='sr-only' role='status'>
          已复制当前页面链接
        </span>
      )}

      {/* Command Palette Modal (Portal to body to escape header backdrop-filter containing block) */}
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className='fixed inset-0 z-[100] flex items-start justify-center bg-stone-950/50 px-4 pt-[12vh] backdrop-blur-sm'
            onClick={closePalette}
            role='dialog'
            aria-modal='true'
            aria-label='全局命令面板'
          >
            <div
              className='w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-2xl dark:border-white/15 dark:bg-stone-900'
              onClick={e => e.stopPropagation()}
            >
              {/* Search Input */}
              <div className='flex items-center gap-3 border-b border-stone-200/80 px-4 py-3.5 dark:border-white/10'>
                {isSearching ? (
                  <Loader2 className='h-4 w-4 shrink-0 animate-spin text-lime-600 dark:text-lime-400' />
                ) : (
                  <Search className='h-4 w-4 shrink-0 text-stone-400' />
                )}
                <input
                  ref={inputRef}
                  type='text'
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value)
                    setActiveIndex(0)
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder='搜索文章、应用、页面或命令...'
                  className='flex-1 bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none dark:text-stone-100 dark:placeholder-stone-500'
                />
                <button
                  type='button'
                  onClick={closePalette}
                  aria-label='关闭搜索面板'
                  className='inline-flex h-7 w-7 items-center justify-center rounded-md text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/10 dark:hover:text-stone-200'
                >
                  <X className='h-4 w-4' />
                </button>
              </div>

              {/* Results */}
              <div ref={listRef} className='max-h-[58vh] overflow-y-auto p-2'>
                {groups.length === 0 ? (
                  <div className='py-10 text-center text-sm text-stone-500 dark:text-stone-400'>
                    没有找到匹配的内容
                  </div>
                ) : (
                  groups.map(([groupName, groupItems]) => (
                    <div key={groupName} className='mb-2 last:mb-0'>
                      <div className='code-font px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-stone-400 dark:text-stone-500'>
                        {groupName}
                      </div>
                      <ul className='space-y-0.5'>
                        {groupItems.map(({ item, flatIndex }) => {
                          const isActive = flatIndex === safeActiveIndex
                          return (
                            <li key={item.id}>
                              <button
                                type='button'
                                data-palette-active={
                                  isActive ? 'true' : 'false'
                                }
                                onClick={item.action}
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                  isActive
                                    ? 'bg-lime-100/75 text-stone-950 dark:bg-lime-950/50 dark:text-stone-100'
                                    : 'text-stone-700 hover:bg-stone-100/80 dark:text-stone-300 dark:hover:bg-white/[0.05]'
                                }`}
                              >
                                {renderIcon(item.icon)}
                                <div className='min-w-0 flex-1'>
                                  <div className='truncate text-sm font-medium'>
                                    {item.title}
                                  </div>
                                  {item.subtitle && (
                                    <div className='truncate text-xs text-stone-500 dark:text-stone-400'>
                                      {item.subtitle}
                                    </div>
                                  )}
                                </div>
                                {isActive && (
                                  <ArrowRight className='h-3.5 w-3.5 shrink-0 text-lime-700 dark:text-lime-400' />
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Footer hints */}
              <div className='flex items-center justify-between border-t border-stone-200/80 px-4 py-2 text-[11px] text-stone-400 dark:border-white/10 dark:text-stone-500'>
                <div className='flex items-center gap-3'>
                  <span>↑↓ 选择</span>
                  <span>↵ 打开</span>
                  <span>ESC 关闭</span>
                </div>
                <span className='code-font'>Talljack</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
