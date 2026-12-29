'use client'

import Link from 'next/link'
import { ArrowUpRight, Download, Github, Globe } from 'lucide-react'
import { AppIconTile } from '@/components/AppLandingTemplate'
import HomeRecentPosts from '@/components/HomeRecentPosts'
import { useLocale } from '@/components/LocaleProvider'
import Newsletter from '@/components/Newsletter'
import { allApps } from '@/data/apps'
import { getLocalizedApp } from '@/data/appsEn'
import { openSourceProjects } from '@/data/projects'
import type { BlogPostMeta } from '@/lib/blog'

export default function HomeContent({
  recentPosts,
}: {
  recentPosts: BlogPostMeta[]
}) {
  const { locale, isZh } = useLocale()
  const apps = allApps.map(app => getLocalizedApp(app, locale))

  return (
    <div className='mx-auto max-w-5xl px-6 pb-20 sm:px-8'>
      <section className='grid gap-12 border-b border-stone-300/70 pb-16 pt-8 dark:border-white/10 md:grid-cols-[minmax(0,1.7fr)_minmax(15rem,0.8fr)] md:items-end md:pt-14'>
        <div className='fade-in'>
          <p className='code-font mb-5 text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            INDEPENDENT BUILDER · CHINA → THE INTERNET
          </p>
          <h1 className='heading-font max-w-3xl text-balance text-[2rem] font-semibold leading-[1.15] tracking-[-0.022em] text-stone-950 dark:text-stone-100 sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem]'>
            {isZh ? (
              <>
                把值得解决的问题，
                <span className='block text-stone-500 dark:text-stone-400'>
                  做成真正可用的产品。
                </span>
              </>
            ) : (
              <>
                Turn real friction
                <span className='block text-stone-500 dark:text-stone-400'>
                  into software people use daily.
                </span>
              </>
            )}
          </h1>
          <p className='mt-7 max-w-2xl text-pretty text-base leading-8 text-stone-600 dark:text-stone-300 sm:text-lg'>
            {isZh
              ? '我是 Talljack，一名全栈独立开发者。我持续交付 AI 产品、开发者工具和原生应用，关注学习效率、个人生产力与本地优先的软件体验。'
              : "I'm Talljack, an independent full-stack builder shipping AI products, developer tools, and native Apple apps focused on learning, personal productivity, and local-first software."}
          </p>
          <div className='mt-8 flex flex-wrap items-center gap-4'>
            <Link
              href='/tools'
              className='inline-flex min-h-10 items-center gap-2 rounded-lg bg-lime-300 px-4 py-2 text-sm font-semibold text-stone-950 transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 dark:ring-offset-stone-950'
            >
              {isZh ? '浏览全部应用与工具' : 'Browse All Apps & Tools'}
              <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
            </Link>
            <a
              href='https://github.com/Talljack'
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-10 items-center gap-2 px-1 py-2 text-sm font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 dark:text-stone-300 dark:decoration-stone-600 dark:hover:text-white'
            >
              <Github aria-hidden='true' className='h-4 w-4' />
              GitHub / Talljack
            </a>
          </div>
        </div>

        <aside className='border-t border-stone-300/70 pt-6 dark:border-white/10 md:border-l md:border-t-0 md:pl-8 md:pt-0'>
          <p className='code-font text-[11px] tracking-[0.18em] text-stone-500 dark:text-stone-400'>
            BUILD LOG
          </p>
          <dl className='mt-5 space-y-5'>
            <div>
              <dt className='text-3xl font-semibold tabular-nums text-stone-950 dark:text-stone-100'>
                350+
              </dt>
              <dd className='mt-1 text-sm text-stone-500 dark:text-stone-400'>
                EchoType GitHub Stars
              </dd>
            </div>
            <div>
              <dt className='text-3xl font-semibold tabular-nums text-stone-950 dark:text-stone-100'>
                {isZh ? `${apps.length} 款` : `${apps.length}`}
              </dt>
              <dd className='mt-1 text-sm text-stone-500 dark:text-stone-400'>
                {isZh ? '原生与 Web 独立应用' : 'Native & Web Indie Apps'}
              </dd>
            </div>
            <div>
              <dt className='text-3xl font-semibold tabular-nums text-stone-950 dark:text-stone-100'>
                2026 →
              </dt>
              <dd className='mt-1 text-sm text-stone-500 dark:text-stone-400'>
                {isZh ? '持续构建与开源' : 'Building & Open-Sourcing'}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section id='work' className='scroll-mt-10 py-16'>
        <div className='mb-9 flex items-end justify-between gap-6'>
          <div>
            <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
              01 / APPS &amp; PRODUCTS
            </p>
            <h2 className='heading-font mt-3 text-2xl font-semibold tracking-[-0.012em] text-stone-950 dark:text-stone-100 sm:text-3xl'>
              {isZh ? '正在交付的产品与 App' : 'Shipped Products & Apps'}
            </h2>
          </div>
          <Link
            href='/tools'
            className='inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
          >
            {isZh ? '全部应用与工具' : 'All Apps & Tools'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </Link>
        </div>

        <div className='grid gap-5 md:grid-cols-2'>
          {apps.map((app, index) => (
            <article
              key={app.slug}
              className={`group flex flex-col justify-between rounded-xl border border-stone-200/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:hover:border-white/20 ${
                index === 0
                  ? 'bg-white shadow-[0_12px_40px_rgba(28,25,23,0.08)] dark:bg-white/[0.05] dark:shadow-none'
                  : 'bg-stone-100/70 dark:bg-white/[0.025]'
              }`}
            >
              <div>
                <div className='flex items-start justify-between gap-3'>
                  <div className='flex items-center gap-3'>
                    <AppIconTile app={app} size='md' />
                    <div>
                      <Link
                        href={app.route}
                        className='heading-font text-xl font-semibold tracking-[-0.014em] text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'
                      >
                        {app.name}
                      </Link>
                      <div className='mt-1 flex flex-wrap gap-1.5'>
                        {app.platforms.map(p => (
                          <span
                            key={p}
                            className='code-font rounded bg-stone-200/70 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-white/10 dark:text-stone-300'
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className='code-font text-[11px] text-stone-400'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className='mt-4 text-sm leading-6 text-stone-600 dark:text-stone-300'>
                  {app.tagline}
                </p>
              </div>

              <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/70 pt-4 dark:border-white/10'>
                <Link
                  href={app.route}
                  className='inline-flex items-center gap-1 text-sm font-semibold text-stone-950 underline decoration-lime-400 decoration-2 underline-offset-4 dark:text-stone-100'
                >
                  {isZh ? '查看介绍' : 'Learn more'}
                  <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
                </Link>

                <div className='flex items-center gap-2'>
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
                      {isZh ? '立即体验' : 'Try Online'}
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

      <section className='border-t border-stone-300/70 py-16 dark:border-white/10'>
        <div className='grid gap-10 md:grid-cols-[0.7fr_1.3fr]'>
          <div>
            <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
              02 / OPEN SOURCE
            </p>
            <h2 className='heading-font mt-3 text-2xl font-semibold tracking-[-0.012em] text-stone-950 dark:text-stone-100'>
              {isZh
                ? '把重复工作，沉淀成公共工具。'
                : 'Turn repeated work into public tools.'}
            </h2>
            <p className='mt-4 text-sm leading-7 text-stone-500 dark:text-stone-400'>
              {isZh
                ? '从 Agent Skills、MCP 到编辑器插件，我更愿意把可复用的部分留下来，让下一次构建更快。'
                : 'From Agent Skills and MCP servers to editor plugins, I open-source the reusable parts so the next build moves faster.'}
            </p>
          </div>

          <div className='divide-y divide-stone-300/70 border-y border-stone-300/70 dark:divide-white/10 dark:border-white/10'>
            {openSourceProjects.map(project => (
              <a
                key={project.name}
                href={project.href}
                target='_blank'
                rel='noreferrer'
                className='group grid min-h-24 grid-cols-[1fr_auto] items-center gap-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 sm:grid-cols-[0.65fr_1.35fr_auto]'
              >
                <strong className='font-semibold text-stone-900 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                  {project.name}
                </strong>
                <span className='hidden text-sm leading-6 text-stone-500 dark:text-stone-400 sm:block'>
                  {isZh ? project.description : project.enDescription}
                </span>
                <span className='code-font flex items-center gap-2 text-[10px] tracking-[0.1em] text-stone-400'>
                  {project.meta}
                  <ArrowUpRight
                    aria-hidden='true'
                    className='h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className='border-t border-stone-300/70 py-16 dark:border-white/10'>
        <div className='mb-7 flex items-end justify-between gap-5'>
          <div>
            <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
              03 / WRITING
            </p>
            <h2 className='heading-font mt-3 text-2xl font-semibold tracking-[-0.012em] text-stone-950 dark:text-stone-100'>
              {isZh ? '构建笔记' : 'Build Notes'}
            </h2>
          </div>
          <Link
            href='/blog'
            className='inline-flex min-h-10 items-center gap-1.5 text-sm text-stone-600 transition-colors hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 dark:text-stone-300 dark:hover:text-white'
          >
            {isZh ? '所有文章' : 'All Posts'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </Link>
        </div>

        <HomeRecentPosts posts={recentPosts} />
      </section>

      <section className='border-t border-stone-300/70 pt-14 dark:border-white/10'>
        <Newsletter
          variant='card'
          title={isZh ? '订阅我的构建日志' : 'Subscribe to Build Notes'}
          description={
            isZh
              ? '获取新产品、开源工具和工程实践更新。不定期发送，只写值得分享的内容。'
              : 'Occasional updates on new products, open-source tools, and engineering notes. No noise.'
          }
        />
      </section>
    </div>
  )
}
