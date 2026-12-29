'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { allApps } from '@/data/apps'
import { siteConfig } from '@/lib/config'
import CommandPalette from './CommandPalette'
import { useLocale } from './LocaleProvider'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'

const appRoutes = new Set(allApps.map(app => app.route))

function isNavActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  if (href === '/tools') {
    return (
      pathname === '/tools' ||
      pathname.startsWith('/tools/') ||
      pathname === '/apps' ||
      pathname.startsWith('/apps/') ||
      Array.from(appRoutes).some(
        route => pathname === route || pathname.startsWith(`${route}/`)
      )
    )
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const pathname = usePathname()
  const { isZh, toggleLocale } = useLocale()

  return (
    <header className='sticky top-0 z-40 w-full border-b border-stone-200/70 bg-[var(--canvas)]/85 backdrop-blur-md transition-colors dark:border-white/10'>
      <div className='mx-auto max-w-5xl px-6 py-2 sm:px-8 sm:py-3.5'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center space-x-7'>
            {/* 品牌 Logo + 名称（统一可点击热区） */}
            <Link
              href='/'
              aria-label='Talljack 首页'
              className='group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 dark:ring-offset-stone-950'
            >
              <Logo size={28} />
              <span className='code-font hidden text-xs font-bold tracking-[0.14em] text-stone-900 transition-colors group-hover:text-stone-700 dark:text-stone-100 dark:group-hover:text-white sm:inline'>
                TALLJACK
              </span>
            </Link>

            {/* 桌面导航菜单 */}
            <nav className='hidden sm:block' aria-label='主导航'>
              <ul className='flex items-center space-x-6 text-sm'>
                {siteConfig.navigation.map(nav => {
                  const isActive = isNavActive(pathname, nav.href)

                  return (
                    <li key={nav.href}>
                      <Link
                        href={nav.href}
                        prefetch={true}
                        className={`relative py-1 transition-colors ${
                          isActive
                            ? 'font-medium text-stone-950 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-lime-500 dark:text-stone-100 dark:after:bg-lime-300'
                            : 'text-stone-500 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                        }`}
                      >
                        {isZh ? nav.name : nav.enName}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          {/* 右侧功能区 */}
          <div className='flex items-center space-x-1.5'>
            <CommandPalette />

            <div className='flex items-center space-x-0.5'>
              {siteConfig.features.enableRss && (
                <a
                  href='/feed.xml'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-stone-100 sm:h-8 sm:w-8'
                  title='RSS 订阅'
                  aria-label='RSS 订阅'
                >
                  <svg
                    className='h-4 w-4'
                    viewBox='0 0 24 24'
                    fill='currentColor'
                  >
                    <path d='M6.503 20.752c0 1.794-1.456 3.248-3.251 3.248-1.796 0-3.252-1.454-3.252-3.248 0-1.794 1.456-3.248 3.252-3.248 1.795.001 3.251 1.454 3.251 3.248zm-6.503-12.572v4.811c6.05.062 10.96 4.966 11.022 11.009h4.817c-.062-8.71-7.118-15.758-15.839-15.82zm0-3.368c10.58.046 19.152 8.594 19.183 19.188h4.817c-.03-13.231-10.755-23.954-24-24v4.812z' />
                  </svg>
                </a>
              )}
              <a
                href={siteConfig.author.social.github || '#'}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-stone-100 sm:h-8 sm:w-8'
                title='GitHub'
                aria-label='GitHub'
              >
                <svg
                  className='h-4 w-4'
                  viewBox='0 0 24 24'
                  fill='currentColor'
                >
                  <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
                </svg>
              </a>
              {siteConfig.author.social.twitter && (
                <a
                  href={siteConfig.author.social.twitter}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-stone-100 sm:h-8 sm:w-8'
                  title='X (Twitter)'
                  aria-label='X (Twitter)'
                >
                  <svg
                    className='h-4 w-4'
                    viewBox='0 0 24 24'
                    fill='currentColor'
                  >
                    <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
                  </svg>
                </a>
              )}
              <button
                type='button'
                onClick={toggleLocale}
                className='code-font inline-flex h-10 min-w-10 items-center justify-center rounded-lg px-2 text-xs font-semibold text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 dark:text-stone-300 dark:hover:bg-white/[0.08] dark:hover:text-stone-100 sm:h-8 sm:min-w-8'
                title={isZh ? 'Switch to English' : '切换为中文'}
                aria-label={isZh ? 'Switch to English' : '切换为中文'}
              >
                {isZh ? 'EN' : '中文'}
              </button>
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* 移动端导航（≥44px 触控热区，单行不折行） */}
        <nav className='mt-1.5 sm:hidden' aria-label='移动端导航'>
          <ul className='flex flex-nowrap items-center justify-between gap-1 text-sm'>
            {siteConfig.navigation.map(nav => {
              const isActive = isNavActive(pathname, nav.href)

              return (
                <li key={`mobile-${nav.href}`} className='flex-1 text-center'>
                  <Link
                    href={nav.href}
                    prefetch={true}
                    className={`relative inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-2 transition-colors ${
                      isActive
                        ? 'font-medium text-stone-950 after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-lime-500 dark:text-stone-100 dark:after:bg-lime-300'
                        : 'text-stone-500 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {isZh ? nav.name : nav.enName}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
