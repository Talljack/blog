'use client'

import { RefreshCcw, X } from 'lucide-react'
import { usePWAUpdate } from '@/hooks/usePWA'

export default function PWAUpdateBanner() {
  const { showUpdateBanner, updateApp, dismissUpdate } = usePWAUpdate()

  if (!showUpdateBanner) {
    return null
  }

  return (
    <div className='fixed top-0 left-0 right-0 z-50 bg-stone-900 text-stone-100 dark:bg-lime-300 dark:text-stone-950 border-b border-white/10 dark:border-stone-900/10'>
      <div className='max-w-5xl mx-auto px-4 py-2.5'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <RefreshCcw className='w-4 h-4 animate-spin' />
            <div>
              <p className='font-medium text-sm'>应用更新可用</p>
              <p className='text-xs opacity-80'>点击刷新以获取最新功能和改进</p>
            </div>
          </div>

          <div className='flex items-center gap-2'>
            <button
              onClick={updateApp}
              className='bg-white/15 hover:bg-white/25 dark:bg-stone-950/15 dark:hover:bg-stone-950/25 px-3 py-1.5 rounded-md text-xs font-medium transition-colors'
            >
              刷新应用
            </button>
            <button
              onClick={dismissUpdate}
              className='p-1.5 rounded-md hover:bg-white/15 dark:hover:bg-stone-950/15 transition-colors'
              aria-label='关闭更新提示'
            >
              <X className='w-4 h-4' />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
