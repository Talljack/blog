'use client'

import { useEffect, useState } from 'react'

const MIN_VISIBLE_TOTAL_VIEWS = 100

export default function TotalViewsCounter() {
  const [totalViews, setTotalViews] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false

    const fetchTotalViews = async () => {
      try {
        const response = await fetch('/api/views/total', {
          method: 'GET',
          signal: controller.signal,
        })

        if (!response.ok) {
          if (!cancelled) setTotalViews(0)
          return
        }

        const data = await response.json()
        if (!cancelled) {
          setTotalViews(data.data?.totalViews || 0)
        }
      } catch {
        if (!cancelled) {
          setTotalViews(0)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void fetchTotalViews()
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [])

  if (loading || totalViews === null || totalViews < MIN_VISIBLE_TOTAL_VIEWS) {
    return null
  }

  return (
    <>
      <span className='text-xs text-stone-500 dark:text-stone-400'>
        总访问量:{' '}
        <span className='font-medium text-stone-700 dark:text-stone-300 tabular-nums'>
          {totalViews.toLocaleString()}
        </span>
      </span>
      <span>·</span>
    </>
  )
}
