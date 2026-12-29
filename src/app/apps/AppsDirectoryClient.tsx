'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Download, Globe } from 'lucide-react'
import { allApps, type AppCategory } from '@/data/apps'
import { getLocalizedApp } from '@/data/appsEn'
import { AppIconTile } from '@/components/AppLandingTemplate'
import { useLocale } from '@/components/LocaleProvider'

type FilterKey = 'all' | AppCategory

const filters: { key: FilterKey; label: string; enLabel: string }[] = [
  { key: 'all', label: '全部应用', enLabel: 'All Apps' },
  { key: 'ios', label: 'iOS / watchOS', enLabel: 'iOS / watchOS' },
  { key: 'macos', label: 'macOS', enLabel: 'macOS' },
  { key: 'web', label: 'Web / AI', enLabel: 'Web / AI' },
]

export default function AppsDirectoryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const { locale, isZh } = useLocale()
  const localizedApps = allApps.map(app => getLocalizedApp(app, locale))

  const filtered = localizedApps.filter(app => {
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
    return app.category === 'web'
  })

  return (
    <div className='mx-auto max-w-5xl px-6 pb-24 sm:px-8'>
      <section className='border-b border-stone-300/70 pb-10 pt-8 dark:border-white/10 md:pt-12'>
        <p className='code-font text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          APPS &amp; PRODUCTS · {allApps.length} SHIPPED
        </p>
        <h1 className='heading-font mt-3 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
          {isZh ? 'Talljack 的全部应用' : 'All Apps by Talljack'}
        </h1>
        <p className='mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          {isZh
            ? '每一款应用都坚持本地优先、原生体验与克制设计。点击任意卡片查看完整介绍，或直接前往 App Store / 桌面端下载体验。'
            : 'Every app is built local-first with native craft and restrained design. Pick any card to explore details or download directly.'}
        </p>

        {/* Filter Pills */}
        <div className='mt-7 flex flex-wrap gap-2'>
          {filters.map(filter => {
            const active = activeFilter === filter.key
            const count =
              filter.key === 'all'
                ? allApps.length
                : allApps.filter(app => {
                    if (filter.key === 'ios')
                      return (
                        app.category === 'ios' ||
                        app.platforms.some(p => p.includes('iOS'))
                      )
                    if (filter.key === 'macos')
                      return (
                        app.category === 'macos' ||
                        app.platforms.some(p => p.includes('macOS'))
                      )
                    return app.category === 'web'
                  }).length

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

      {/* Apps Grid */}
      <section className='mt-10 grid gap-5 md:grid-cols-2'>
        {filtered.map(app => (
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
      </section>
    </div>
  )
}
