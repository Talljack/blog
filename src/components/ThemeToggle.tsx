'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <button
      type='button'
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className='inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-stone-100 sm:h-8 sm:w-8'
      aria-label='切换深浅色主题'
      title='切换深浅色主题'
    >
      <Sun className='hidden h-4 w-4 dark:block' aria-hidden='true' />
      <Moon className='block h-4 w-4 dark:hidden' aria-hidden='true' />
    </button>
  )
}
