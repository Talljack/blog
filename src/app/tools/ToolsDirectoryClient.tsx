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
import { getLocalizedApp } from '@/data/appsEn'
import {
  allToolkitItems,
  communitySkillsPicks,
  dailyStackGroups,
  openSourceItems,
  skillsAndMcpItems,
} from '@/data/toolkit'
import { AppIconTile } from '@/components/AppLandingTemplate'
import { useLocale } from '@/components/LocaleProvider'

type FilterKey = 'all' | 'ios' | 'macos' | 'web' | 'skills' | 'opensource'

const filters: { key: FilterKey; label: string; enLabel: string }[] = [
  { key: 'all', label: '全部', enLabel: 'All' },
  { key: 'ios', label: 'iOS / watchOS', enLabel: 'iOS / watchOS' },
  { key: 'macos', label: 'macOS', enLabel: 'macOS' },
  { key: 'web', label: 'Web / AI', enLabel: 'Web / AI' },
  { key: 'skills', label: 'Skills & MCP', enLabel: 'Skills & MCP' },
  { key: 'opensource', label: '开源插件', enLabel: 'Open Source' },
]

export default function ToolsDirectoryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const { locale, isZh } = useLocale()
  const localizedApps = allApps.map(app => getLocalizedApp(app, locale))

  const filteredApps = localizedApps.filter(app => {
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
          REPOS &amp; TOOLS
        </p>
        <h1 className='heading-font mt-3 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
          {isZh
            ? '应用、Skills 与开源工具'
            : 'Apps, Skills & Open-Source Tools'}
        </h1>
        <p className='mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          {isZh
            ? '这里收纳我构建的全部产品与开发工具：包括原生 iOS / macOS / watchOS 应用、AI Web 产品，以及面向 AI Coding 的 Agent Skills、MCP Server 和开源插件。'
            : 'All products and developer tools I build: native iOS, macOS, and watchOS apps, AI web products, plus Agent Skills, MCP servers, and open-source plugins.'}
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
                {isZh ? filter.label : filter.enLabel}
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
                {isZh ? '原生与 Web 应用' : 'Native & Web Apps'}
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
                    {isZh ? '产品介绍' : 'Details'}
                    <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
                  </Link>

                  <div className='flex flex-wrap items-center gap-2'>
                    {app.category === 'macos' && app.macDownloadUrl ? (
                      <a
                        href={app.macDownloadUrl}
                        target={
                          app.macDownloadUrl.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          app.macDownloadUrl.startsWith('http')
                            ? 'noreferrer'
                            : undefined
                        }
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        {isZh ? '下载 macOS' : 'Download macOS'}
                      </a>
                    ) : app.webUrl ? (
                      <a
                        href={app.webUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-lime-300 px-3 py-1.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-lime-200'
                      >
                        <Globe aria-hidden='true' className='h-3.5 w-3.5' />
                        {isZh ? '在线体验' : 'Try Online'}
                      </a>
                    ) : app.appStoreUrl ? (
                      <a
                        href={app.appStoreUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        App Store
                      </a>
                    ) : app.macDownloadUrl ? (
                      <a
                        href={app.macDownloadUrl}
                        target={
                          app.macDownloadUrl.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          app.macDownloadUrl.startsWith('http')
                            ? 'noreferrer'
                            : undefined
                        }
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        {isZh ? '下载 macOS' : 'Download macOS'}
                      </a>
                    ) : app.statusBadge ? (
                      <span className='code-font rounded-lg border border-stone-200/80 bg-stone-100/80 px-2.5 py-1 text-[11px] font-medium text-stone-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300'>
                        {app.statusBadge}
                      </span>
                    ) : null}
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
                {isZh
                  ? 'Agent Skills、MCP 与开源工具'
                  : 'Agent Skills, MCP & Open Source'}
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

                <div className='mt-4 flex items-center justify-between border-t border-stone-200/60 pt-3 dark:border-white/10'>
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
                    {isZh ? '查看源码' : 'Source'}
                    <ArrowUpRight className='h-3.5 w-3.5' />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Daily Stack / Uses Section */}
      {activeFilter === 'all' && (
        <section className='mt-16 border-t border-stone-300/70 pt-12 dark:border-white/10'>
          <div className='mb-6 flex flex-wrap items-end justify-between gap-3'>
            <div>
              <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
                USES / DAILY STACK
              </p>
              <h2 className='heading-font mt-2 text-lg font-semibold text-stone-950 dark:text-stone-100'>
                {isZh ? '我日常在用的工具栈' : 'My Daily Tooling Stack'}
              </h2>
            </div>
            <code className='code-font rounded-lg border border-stone-200/80 bg-stone-100/80 px-3 py-1.5 text-xs text-stone-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300'>
              npx skills add Talljack/skills
            </code>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            {dailyStackGroups.map(group => (
              <div
                key={group.label}
                className='rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.025]'
              >
                <h3 className='heading-font text-sm font-semibold text-stone-950 dark:text-stone-100'>
                  {group.label}
                </h3>
                <ul className='mt-3 space-y-2 text-sm leading-6 text-stone-600 dark:text-stone-400'>
                  {group.items.map(item => (
                    <li key={item} className='flex items-start gap-2'>
                      <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500 dark:bg-lime-300' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Community Skills Recommendations */}
          <div className='mt-12'>
            <div className='mb-5 flex flex-wrap items-end justify-between gap-2'>
              <div>
                <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
                  COMMUNITY PICKS · SKILLS I USE DAILY
                </p>
                <h3 className='heading-font mt-1.5 text-base font-semibold text-stone-950 dark:text-stone-100'>
                  {isZh
                    ? '我日常在用的社区开源 Skills（非本人作品，直链原作者）'
                    : 'Community Open-Source Skills I Use Daily'}
                </h3>
              </div>
              <span className='code-font text-xs text-stone-400'>
                {communitySkillsPicks.length} PICKS
              </span>
            </div>

            <div className='grid gap-3.5 sm:grid-cols-2'>
              {communitySkillsPicks.map(skill => (
                <a
                  key={skill.name}
                  href={skill.href}
                  target='_blank'
                  rel='noreferrer'
                  className='group flex flex-col justify-between rounded-xl border border-stone-200/80 bg-white/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20'
                >
                  <div>
                    <div className='flex items-center justify-between gap-2'>
                      <div className='flex items-center gap-2'>
                        <span className='heading-font text-sm font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                          {skill.name}
                        </span>
                        <span className='code-font text-[11px] text-stone-400'>
                          by {skill.author}
                        </span>
                      </div>
                      <span className='code-font rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-500 dark:bg-white/[0.08] dark:text-stone-400'>
                        {skill.tag}
                      </span>
                    </div>
                    <p className='mt-2 text-xs leading-5 text-stone-600 dark:text-stone-400'>
                      {skill.description}
                    </p>
                  </div>
                  <div className='mt-3 flex items-center justify-end gap-1 text-[11px] font-medium text-stone-400 group-hover:text-stone-900 dark:group-hover:text-stone-100'>
                    <Github className='h-3 w-3' />
                    {isZh ? '原作者仓库' : 'Author Repo'}
                    <ArrowUpRight className='h-3 w-3' />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
