'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { List, X } from 'lucide-react'
import type { TableOfContentsItem } from '@/types/blog'

interface TableOfContentsProps {
  content: string
  className?: string
  maxDepth?: number
  position?: 'sticky' | 'fixed' | 'static'
}

function parseHeadingsFromHtml(
  htmlContent: string,
  maxDepth: number
): TableOfContentsItem[] {
  const regex = /<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi
  const items: TableOfContentsItem[] = []
  let match: RegExpExecArray | null
  let index = 0

  while ((match = regex.exec(htmlContent)) !== null) {
    const level = parseInt(match[1], 10)
    if (level > maxDepth) {
      index++
      continue
    }
    const attrs = match[2] || ''
    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i)
    const id = idMatch ? idMatch[1] : `heading-${index}`
    const title = match[3].replace(/<[^>]+>/g, '').trim()

    if (title) {
      items.push({ id, title, level, children: [] })
    }
    index++
  }

  return items
}

function buildTocTree(flatItems: TableOfContentsItem[]): TableOfContentsItem[] {
  const tocItems: TableOfContentsItem[] = []
  const stack: { item: TableOfContentsItem; level: number }[] = []

  for (const raw of flatItems) {
    const tocItem: TableOfContentsItem = { ...raw, children: [] }
    while (stack.length > 0 && stack[stack.length - 1].level >= tocItem.level) {
      stack.pop()
    }
    if (stack.length === 0) {
      tocItems.push(tocItem)
    } else {
      const parent = stack[stack.length - 1].item
      parent.children = parent.children || []
      parent.children.push(tocItem)
    }
    stack.push({ item: tocItem, level: tocItem.level })
  }

  return tocItems
}

export default function TableOfContents({
  content,
  className = '',
  maxDepth = 4,
  position = 'sticky',
}: TableOfContentsProps) {
  const toc = useMemo(
    () =>
      content ? buildTocTree(parseHeadingsFromHtml(content, maxDepth)) : [],
    [content, maxDepth]
  )
  const [activeId, setActiveId] = useState<string>('')
  const observerRef = useRef<IntersectionObserver | null>(null)

  // 滚动监听，高亮当前章节
  useEffect(() => {
    const headingElements = Array.from(
      document.querySelectorAll('h1, h2, h3, h4, h5, h6')
    )
      .filter(el => el.id)
      .slice(0, maxDepth * 10) // 防止过多元素

    if (headingElements.length === 0) return

    observerRef.current = new IntersectionObserver(
      entries => {
        const visibleHeadings = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => {
            const aRect = a.boundingClientRect
            const bRect = b.boundingClientRect
            return Math.abs(aRect.top) - Math.abs(bRect.top)
          })

        if (visibleHeadings.length > 0) {
          setActiveId(visibleHeadings[0].target.id)
        }
      },
      {
        rootMargin: '-80px 0px -80% 0px',
        threshold: 0.1,
      }
    )

    headingElements.forEach(el => {
      observerRef.current?.observe(el)
    })

    return () => {
      observerRef.current?.disconnect()
    }
  }, [toc, maxDepth])

  // 点击目录项跳转
  const handleTOCClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offsetTop = element.offsetTop - 100 // 考虑固定头部
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      })
      setActiveId(id)
    }
  }

  // 渲染目录项
  const renderTOCItem = (
    item: TableOfContentsItem,
    depth = 0
  ): React.ReactNode => {
    const isActive = activeId === item.id
    const hasChildren = item.children && item.children.length > 0

    return (
      <li
        key={item.id}
        style={depth > 0 ? { paddingLeft: `${depth * 12}px` } : undefined}
      >
        <button
          onClick={() => handleTOCClick(item.id)}
          className={`
            w-full text-left text-xs transition-colors duration-200
            hover:text-stone-950 dark:hover:text-stone-100
            ${
              isActive
                ? 'bg-lime-100/75 font-medium text-lime-900 dark:bg-lime-950/50 dark:text-lime-300'
                : 'text-stone-600 dark:text-stone-400'
            }
            block rounded-md px-2.5 py-1.5
          `}
          title={item.title}
        >
          <span className='line-clamp-2 leading-snug'>{item.title}</span>
        </button>

        {hasChildren && (
          <ul className='mt-0.5 space-y-0.5'>
            {item.children?.map(child => renderTOCItem(child, depth + 1))}
          </ul>
        )}
      </li>
    )
  }

  if (toc.length === 0) {
    return null
  }

  const positionClasses = {
    sticky: 'sticky top-20',
    fixed: 'fixed top-20 right-4 z-30',
    static: 'static',
  }

  return (
    <nav
      className={`
        ${positionClasses[position]}
        w-full bg-white/85 dark:bg-stone-900/85 backdrop-blur-md
        border border-stone-200/80 dark:border-white/10
        rounded-xl shadow-sm p-3 lg:p-4
        max-h-[min(60vh,400px)] lg:max-h-[calc(100vh-200px)] overflow-y-auto
        text-sm lg:text-base
        ${className}
      `}
      aria-label='目录导航'
    >
      {/* 头部 */}
      <div className='flex items-center gap-2 mb-3'>
        <List className='w-4 h-4 text-lime-600 dark:text-lime-400' />
        <h3 className='font-semibold text-stone-900 dark:text-stone-100 text-sm'>
          目录
        </h3>
      </div>

      {/* 目录内容 */}
      <ul className='space-y-0.5'>{toc.map(item => renderTOCItem(item))}</ul>
    </nav>
  )
}

// 简化版移动端TOC
interface MobileTOCProps {
  content: string
  maxDepth?: number
}

export function MobileTableOfContents({
  content,
  maxDepth = 3,
}: MobileTOCProps) {
  const toc = useMemo(
    () => (content ? parseHeadingsFromHtml(content, maxDepth) : []),
    [content, maxDepth]
  )
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const handleItemClick = (id: string) => {
    const element = document.getElementById(id)
    setIsOpen(false)
    if (element) {
      requestAnimationFrame(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveId(id)
      })
    }
  }

  if (toc.length === 0) return null

  return (
    <>
      {/* 移动端与中等屏触发按钮（贴右下侧与回到顶部同轴对齐，绝不遮挡正文左边缘） */}
      <button
        type='button'
        onClick={() => setIsOpen(true)}
        className='fixed bottom-20 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200/90 bg-white/95 text-stone-800 shadow-lg backdrop-blur-md transition-transform active:scale-95 dark:border-white/15 dark:bg-stone-900/95 dark:text-stone-100 sm:right-6 xl:hidden'
        aria-label='打开目录'
        title='打开文章目录'
      >
        <List className='h-5 w-5' />
      </button>

      {/* 底部半屏抽屉 */}
      {isOpen && (
        <div
          className='fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 backdrop-blur-xs xl:hidden'
          onClick={() => setIsOpen(false)}
          role='dialog'
          aria-modal='true'
          aria-label='文章目录'
        >
          <div
            className='max-h-[75dvh] w-full overflow-hidden rounded-t-2xl border-t border-stone-200/80 bg-[var(--canvas)] shadow-2xl dark:border-white/15'
            onClick={e => e.stopPropagation()}
          >
            <div className='flex items-center justify-between border-b border-stone-200/80 px-5 py-3.5 dark:border-white/10'>
              <div className='flex items-center gap-2'>
                <List className='h-4 w-4 text-lime-600 dark:text-lime-400' />
                <h2 className='heading-font text-sm font-semibold text-stone-950 dark:text-stone-100'>
                  文章目录
                </h2>
              </div>
              <button
                type='button'
                onClick={() => setIsOpen(false)}
                className='flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-stone-100'
                aria-label='关闭目录'
              >
                <X className='h-4 w-4' />
              </button>
            </div>

            <div className='max-h-[calc(75dvh-56px)] overflow-y-auto px-4 py-3 pb-8'>
              <ul className='space-y-1'>
                {toc.map(item => (
                  <li key={item.id}>
                    <button
                      type='button'
                      onClick={() => handleItemClick(item.id)}
                      className={`
                        w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors
                        ${
                          activeId === item.id
                            ? 'bg-lime-100/80 font-medium text-lime-900 dark:bg-lime-950/50 dark:text-lime-300'
                            : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-white/[0.06]'
                        }
                      `}
                      style={{
                        paddingLeft: `${Math.max(0, item.level - 2) * 14 + 12}px`,
                      }}
                    >
                      <span className='line-clamp-2 leading-snug'>
                        {item.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
