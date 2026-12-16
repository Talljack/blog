'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Blocks,
  Download,
  Github,
  Globe,
  Terminal,
  Wrench,
} from 'lucide-react'
import { allApps } from '@/data/apps'
import { openSourceProjects } from '@/data/projects'
import { AppIconTile } from '@/components/AppLandingTemplate'

type FilterKey = 'all' | 'ios' | 'macos' | 'web' | 'skills' | 'opensource'

interface ToolkitItem {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  href: string
  category: 'skills' | 'opensource'
  badge: string
}

const skillsAndMcpItems: ToolkitItem[] = [
  {
    id: 'agent-skills',
    name: 'Agent Skills 集合',
    tagline:
      '面向 Claude Code、Codex、Gemini CLI、OpenCode 的可复用工程与写作工作流。',
    description:
      '沉淀自真实独立开发与 AI 实战的一整套 Skills：包含安全审计、Stripe 支付闭环、iOS 上架流水线、多角色产品评审与博客/X 内容创作流程。',
    tags: ['Skills', 'Claude Code', 'Codex', 'Gemini CLI'],
    href: 'https://github.com/Talljack/skills',
    category: 'skills',
    badge: 'SKILLS',
  },
  {
    id: 'content-manager-mcp',
    name: 'content-manager-mcp',
    tagline: '处理 Markdown、生成文档与检索本地笔记的 MCP Server。',
    description:
      '让 AI Agent 通过标准 Model Context Protocol 安全读写 Markdown 内容库、检索笔记和自动化内容整理。',
    tags: ['MCP', 'TypeScript', 'Markdown'],
    href: 'https://github.com/Talljack/content-manager-mcp',
    category: 'skills',
    badge: 'MCP',
  },
  {
    id: 'ios-indie-starter',
    name: 'ios-indie-starter',
    tagline: '独立开发者 Swift 6 + SwiftUI + StoreKit 2 快速启动模板。',
    description:
      '内置零 FOUC 主题、StoreKit 2 订阅与免费试用付费墙、JSON 备份恢复、中英双语本地化与 App Store 上架清单。',
    tags: ['Swift 6', 'SwiftUI', 'StoreKit 2', 'Starter'],
    href: 'https://github.com/Talljack/ios-indie-starter',
    category: 'skills',
    badge: 'STARTER',
  },
]

const openSourceItems: ToolkitItem[] = openSourceProjects
  .filter(p => p.name !== 'Agent Skills' && p.name !== 'content-manager-mcp')
  .map(p => ({
    id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: p.name,
    tagline: p.description,
    description: p.description,
    tags: [p.meta],
    href: p.href,
    category: 'opensource' as const,
    badge: p.meta,
  }))

const allToolkitItems: ToolkitItem[] = [
  ...skillsAndMcpItems,
  ...openSourceItems,
]

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'ios', label: 'iOS / watchOS' },
  { key: 'macos', label: 'macOS' },
  { key: 'web', label: 'Web / AI' },
  { key: 'skills', label: 'Skills & MCP' },
  { key: 'opensource', label: '开源插件' },
]

export default function ToolsDirectoryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const filteredApps = allApps.filter(app => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'ios') {
      return (
        app.category === 'ios' || app.platforms.some(p => p.includes('iOS'))
      )
    }
    if (activeFilter === 'macos') {
      return (
        app.category === 'macos' || app.platforms.some(p => p.includes('macOS'))
      )
    }
    if (activeFilter === 'web') return app.category === 'web'
    return false
  })

  const filteredToolkit = allToolkitItems.filter(item => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'skills') return item.category === 'skills'
    if (activeFilter === 'opensource') return item.category === 'opensource'
    return false
  })

  const getCount = (key: FilterKey) => {
    if (key === 'all') return allApps.length + allToolkitItems.length
    if (key === 'ios') {
      return allApps.filter(
        a => a.category === 'ios' || a.platforms.some(p => p.includes('iOS'))
      ).length
    }
    if (key === 'macos') {
      return allApps.filter(
        a =>
          a.category === 'macos' || a.platforms.some(p => p.includes('macOS'))
      ).length
    }
    if (key === 'web') return allApps.filter(a => a.category === 'web').length
    if (key === 'skills') return skillsAndMcpItems.length
    return openSourceItems.length
  }

  return (
    <div className='mx-auto max-w-5xl px-6 pb-24 sm:px-8'>
      <section className='border-b border-stone-300/70 pb-10 pt-8 dark:border-white/10 md:pt-12'>
        <p className='code-font text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          TOOLS &amp; APPS · {allApps.length} APPS · {allToolkitItems.length}{' '}
          SKILLS &amp; OSS
        </p>
        <h1 className='heading-font mt-3 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
          应用、Skills 与开源工具
        </h1>
        <p className='mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          这里收纳我构建的全部产品与开发工具：包括原生 iOS / macOS / watchOS
          应用、AI Web 产品，以及面向 AI Coding 的 Agent Skills、MCP Server
          和开源插件。
        </p>

        {/* Filter Pills */}
        <div className='mt-7 flex flex-wrap gap-2'>
          {filters.map(filter => {
            const active = activeFilter === filter.key
            const count = getCount(filter.key)

            return (
              <button
                key={filter.key}
                type='button'
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-stone-950 text-white dark:bg-lime-300 dark:text-stone-950'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.12]'
                }`}
              >
                {filter.label}
                <span
                  className={`code-font text-[11px] ${
                    active ? 'opacity-80' : 'text-stone-400 dark:text-stone-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Apps Section */}
      {filteredApps.length > 0 && (
        <section className='mt-10'>
          {activeFilter === 'all' && (
            <div className='mb-5 flex items-center justify-between'>
              <h2 className='heading-font text-lg font-semibold text-stone-950 dark:text-stone-100'>
                原生与 Web 应用
              </h2>
              <span className='code-font text-xs text-stone-400'>
                {filteredApps.length} APPS
              </span>
            </div>
          )}

          <div className='grid gap-5 md:grid-cols-2'>
            {filteredApps.map(app => (
              <article
                key={app.slug}
                className='group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(28,25,23,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-none dark:hover:border-white/20'
              >
                <div>
                  <div className='flex items-start justify-between gap-4'>
                    <div className='flex items-center gap-3.5'>
                      <AppIconTile app={app} size='md' />
                      <div>
                        <Link
                          href={app.route}
                          className='heading-font text-xl font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'
                        >
                          {app.name}
                        </Link>
                        <div className='mt-1 flex flex-wrap gap-1.5'>
                          {app.platforms.map(p => (
                            <span
                              key={p}
                              className='code-font rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-white/10 dark:text-stone-300'
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className='mt-4 text-sm font-medium leading-6 text-stone-800 dark:text-stone-200'>
                    {app.tagline}
                  </p>
                  <p className='mt-2 line-clamp-3 text-sm leading-6 text-stone-500 dark:text-stone-400'>
                    {app.description}
                  </p>
                </div>

                <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/70 pt-4 dark:border-white/10'>
                  <Link
                    href={app.route}
                    className='inline-flex items-center gap-1 text-sm font-semibold text-stone-950 underline decoration-lime-400 decoration-2 underline-offset-4 dark:text-stone-100'
                  >
                    产品介绍
                    <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
                  </Link>

                  <div className='flex flex-wrap items-center gap-2'>
                    {app.appStoreUrl && (
                      <a
                        href={app.appStoreUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        App Store
                      </a>
                    )}

                    {app.webUrl && (
                      <a
                        href={app.webUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-lime-300 px-3 py-1.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-lime-200'
                      >
                        <Globe aria-hidden='true' className='h-3.5 w-3.5' />
                        在线体验
                      </a>
                    )}

                    {!app.appStoreUrl && !app.webUrl && app.macDownloadUrl && (
                      <a
                        href={app.macDownloadUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        下载 macOS
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills, MCP & Open Source Tools Section */}
      {filteredToolkit.length > 0 && (
        <section className={filteredApps.length > 0 ? 'mt-14' : 'mt-10'}>
          {activeFilter === 'all' && (
            <div className='mb-5 flex items-center justify-between'>
              <h2 className='heading-font text-lg font-semibold text-stone-950 dark:text-stone-100'>
                Agent Skills、MCP 与开源工具
              </h2>
              <span className='code-font text-xs text-stone-400'>
                {filteredToolkit.length} REPOS
              </span>
            </div>
          )}

          <div className='grid gap-4 md:grid-cols-2'>
            {filteredToolkit.map(item => (
              <a
                key={item.id}
                href={item.href}
                target='_blank'
                rel='noreferrer'
                className='group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
              >
                <div>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-center gap-2.5'>
                      <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lime-100/80 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300'>
                        {item.category === 'skills' ? (
                          <Blocks className='h-4 w-4' />
                        ) : item.badge === 'VS CODE' ? (
                          <Terminal className='h-4 w-4' />
                        ) : (
                          <Wrench className='h-4 w-4' />
                        )}
                      </span>
                      <h3 className='heading-font text-base font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                        {item.name}
                      </h3>
                    </div>
                    <span className='code-font shrink-0 rounded bg-stone-200/70 px-2 py-0.5 text-[10px] text-stone-600 dark:bg-white/10 dark:text-stone-300'>
                      {item.badge}
                    </span>
                  </div>

                  <p className='mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400'>
                    {item.tagline}
                  </p>
                </div>

                <div className='mt-4 flex items-center justify-between pt-3 border-t border-stone-200/60 dark:border-white/10'>
                  <div className='flex flex-wrap gap-1.5'>
                    {item.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className='code-font rounded bg-stone-200/60 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-white/[0.08] dark:text-stone-400'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className='inline-flex items-center gap-1 text-xs font-medium text-stone-500 group-hover:text-stone-900 dark:text-stone-400 dark:group-hover:text-stone-100'>
                    <Github className='h-3.5 w-3.5' />
                    查看源码
                    <ArrowUpRight className='h-3.5 w-3.5' />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
