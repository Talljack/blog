'use client'

import { useState, useEffect } from 'react'
import { WifiOff, Wifi } from 'lucide-react'

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [showOfflineMessage, setShowOfflineMessage] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setShowOfflineMessage(true)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    let initialTimer: number | undefined
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      initialTimer = window.setTimeout(handleOffline, 0)
    }

    return () => {
      if (initialTimer !== undefined) window.clearTimeout(initialTimer)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    if (isOnline && showOfflineMessage) {
      const timer = setTimeout(() => {
        setShowOfflineMessage(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isOnline, showOfflineMessage])

  if (!showOfflineMessage) {
    return null
  }

  return (
    <div className='fixed left-4 right-4 top-16 z-40 transition-all duration-300 md:left-auto md:right-4 md:max-w-sm'>
      <div
        className={`rounded-xl border p-4 shadow-lg ${
          isOnline
            ? 'border-lime-300/80 bg-lime-50 dark:border-lime-500/30 dark:bg-stone-900'
            : 'border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-stone-900'
        }`}
      >
        <div className='flex items-center gap-3'>
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full ${
              isOnline
                ? 'bg-lime-200/80 dark:bg-lime-950/60'
                : 'bg-red-100 dark:bg-red-950/50'
            }`}
          >
            {isOnline ? (
              <Wifi className='h-4 w-4 text-lime-800 dark:text-lime-300' />
            ) : (
              <WifiOff className='h-4 w-4 text-red-600 dark:text-red-400' />
            )}
          </div>

          <div className='flex-1'>
            <p
              className={`text-sm font-medium ${
                isOnline
                  ? 'text-stone-900 dark:text-stone-100'
                  : 'text-red-900 dark:text-red-200'
              }`}
            >
              {isOnline ? '网络连接已恢复' : '网络连接断开'}
            </p>
            <p
              className={`mt-0.5 text-xs ${
                isOnline
                  ? 'text-stone-600 dark:text-stone-400'
                  : 'text-red-700 dark:text-red-300'
              }`}
            >
              {isOnline ? '您现在可以访问最新内容' : '您仍可以浏览已缓存的内容'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
