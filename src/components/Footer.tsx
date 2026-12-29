'use client'

import Link from 'next/link'
import { siteConfig } from '@/lib/config'
import { useLocale } from './LocaleProvider'
import Logo from './Logo'
import TotalViewsCounter from './TotalViewsCounter'

export default function Footer() {
  const year = new Date().getFullYear()
  const { isZh } = useLocale()

  return (
    <footer className='mt-20 border-t border-stone-200/80 py-10 dark:border-white/10'>
      <div className='mx-auto max-w-5xl px-6 sm:px-8'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
          <div className='space-y-2'>
            <div className='flex items-center gap-2.5'>
              <Logo size={22} />
              <span className='code-font text-xs font-bold tracking-[0.14em] text-stone-900 dark:text-stone-100'>
                TALLJACK
              </span>
              <span className='text-xs text-stone-400 dark:text-stone-500'>
                ·
              </span>
              <span className='text-xs text-stone-500 dark:text-stone-400'>
                Independent Builder
              </span>
            </div>
            <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500 dark:text-stone-400'>
              <TotalViewsCounter />
              <span>
                © {year} {siteConfig.author.name}.{' '}
                {isZh ? '保留所有权利。' : 'All rights reserved.'}
              </span>
            </div>
          </div>

          <nav
            aria-label='页脚导航'
            className='flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-500 dark:text-stone-400'
          >
            {siteConfig.navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className='transition-colors hover:text-stone-950 dark:hover:text-stone-100'
              >
                {isZh ? item.name : item.enName}
              </Link>
            ))}
            {siteConfig.features.enableRss && (
              <a
                href='/feed.xml'
                target='_blank'
                rel='noopener noreferrer'
                className='transition-colors hover:text-stone-950 dark:hover:text-stone-100'
              >
                RSS
              </a>
            )}
            <a
              href='/llms.txt'
              target='_blank'
              rel='noopener noreferrer'
              className='code-font transition-colors hover:text-stone-950 dark:hover:text-stone-100'
            >
              llms.txt
            </a>
            {siteConfig.author.social.github && (
              <a
                href={siteConfig.author.social.github}
                target='_blank'
                rel='noopener noreferrer'
                className='transition-colors hover:text-stone-950 dark:hover:text-stone-100'
              >
                GitHub
              </a>
            )}
            {siteConfig.author.social.twitter && (
              <a
                href={siteConfig.author.social.twitter}
                target='_blank'
                rel='noopener noreferrer'
                className='transition-colors hover:text-stone-950 dark:hover:text-stone-100'
              >
                X
              </a>
            )}
          </nav>
        </div>
      </div>
    </footer>
  )
}
