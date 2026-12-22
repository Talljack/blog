import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, Wrench } from 'lucide-react'

export const metadata: Metadata = {
  title: '页面未找到',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className='mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-6 py-20 sm:px-8'>
      <p className='code-font text-xs font-medium tracking-[0.18em] text-lime-700 dark:text-lime-300'>
        404 / NOT FOUND
      </p>
      <h1 className='heading-font mt-4 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
        这个页面不存在，或已经搬家了。
      </h1>
      <p className='mt-4 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400 sm:text-base'>
        可以回到博客列表继续阅读，或者按{' '}
        <kbd className='code-font rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-xs text-stone-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'>
          ⌘K
        </kbd>{' '}
        直接搜索文章与工具。
      </p>

      <div className='mt-8 flex flex-wrap items-center gap-3'>
        <Link
          href='/blog'
          className='inline-flex min-h-10 items-center gap-2 rounded-lg bg-lime-300 px-4 py-2 text-sm font-semibold text-stone-950 transition-transform duration-200 active:scale-95 hover:bg-lime-200'
        >
          <BookOpen className='h-4 w-4' aria-hidden='true' />
          浏览全部文章
        </Link>
        <Link
          href='/tools'
          className='inline-flex min-h-10 items-center gap-2 rounded-lg border border-stone-300/80 bg-white/70 px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 dark:border-white/15 dark:bg-white/[0.04] dark:text-stone-200 dark:hover:border-white/30'
        >
          <Wrench className='h-4 w-4' aria-hidden='true' />
          独立应用与工具
          <ArrowUpRight className='h-3.5 w-3.5' aria-hidden='true' />
        </Link>
        <Link
          href='/'
          className='inline-flex min-h-10 items-center gap-1.5 px-2 py-2 text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
        >
          <ArrowLeft className='h-4 w-4' aria-hidden='true' />
          返回首页
        </Link>
      </div>
    </div>
  )
}
