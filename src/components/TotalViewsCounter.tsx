'use client'

import { useEffect, useState } from 'react'

const MIN_VISIBLE_TOTAL_VIEWS = 100

export default function TotalViewsCounter() {
  const [totalViews, setTotalViews] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTotalViews = async () => {
      try {
        const response = await fetch('/api/views/total', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error('Failed to fetch total views')
        }

        const data = await response.json()
        setTotalViews(data.data?.totalViews || 0)
      } catch (error) {
        console.error('Error fetching total views:', error)
        setTotalViews(0)
      } finally {
        setLoading(false)
      }
    }

    fetchTotalViews()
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
