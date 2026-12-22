'use client'

import { Eye } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sendPageView, sendViewCountEvent } from '@/lib/analytics'

interface ViewCounterProps {
  slug: string
  increment?: boolean // 是否增加浏览量
  initialViews?: number | null // number: 已有值; null: 父组件正在批量加载，勿重复发请求; undefined: 自行拉取
  className?: string
  minVisible?: number // 低于该阈值时不公开展示阅读数（仍在后台统计）
  showLeadingDot?: boolean
}

export default function ViewCounter({
  slug,
  increment = false,
  initialViews,
  className = '',
  minVisible = 100,
  showLeadingDot = false,
}: ViewCounterProps) {
  const [views, setViews] = useState<number | null>(
    typeof initialViews === 'number' ? initialViews : null
  )
  const [isLoading, setIsLoading] = useState(typeof initialViews !== 'number')

  useEffect(() => {
    if (!increment && initialViews !== undefined) {
      if (typeof initialViews === 'number') {
        setViews(initialViews)
        setIsLoading(false)
      }
      return
    }

    const fetchAndTrackViews = async () => {
      if (!slug || !slug.trim()) {
        setIsLoading(false)
        setViews(0)
        return
      }

      try {
        const viewKey = `viewed-${slug}`
        const gaViewKey = `ga-viewed-${slug}`

        // 检查是否在冷却期内（30分钟）
        const lastViewTime = sessionStorage.getItem(`${viewKey}-time`)
        const now = Date.now()
        const COOLDOWN_TIME = 30 * 60 * 1000 // 30分钟

        const shouldIncrement =
          increment &&
          (!lastViewTime || now - parseInt(lastViewTime) > COOLDOWN_TIME)

        let postSucceeded = false

        // 如果需要增加浏览量，先发POST请求
        if (shouldIncrement) {
          try {
            const postResponse = await fetch('/api/views', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'User-Agent': navigator.userAgent || 'ViewCounter/1.0',
              },
              body: JSON.stringify({ slug }),
            })

            if (postResponse.ok) {
              const postResult = await postResponse.json()
              console.log('ViewCounter: POST response:', postResult)
              if (postResult.success && postResult.data) {
                setViews(postResult.data.views || 0)
                postSucceeded = true
              }

              // 标记为已查看，记录时间戳
              console.log(
                'ViewCounter: Setting sessionStorage keys:',
                viewKey,
                `${viewKey}-time`
              )
              sessionStorage.setItem(viewKey, 'true')
              sessionStorage.setItem(`${viewKey}-time`, now.toString())

              // 发送Google Analytics事件（包含实际浏览量数据）
              if (!sessionStorage.getItem(gaViewKey)) {
                const currentViews = postResult.data.views || 0

                // 发送页面浏览事件和浏览量增量事件
                sendPageView(slug, currentViews)
                sendViewCountEvent(slug, currentViews, true) // true表示这是新的浏览

                sessionStorage.setItem(gaViewKey, 'true')
              }
            }
          } catch (error) {
            console.warn('Error incrementing views:', error)
          }
        }

        // 如果没有增量操作或增量操作失败，获取当前浏览量
        if (!postSucceeded) {
          const response = await fetch(
            `/api/views?slug=${encodeURIComponent(slug)}`,
            {
              headers: {
                'User-Agent': navigator.userAgent || 'ViewCounter/1.0',
              },
            }
          )

          if (response.ok) {
            const result = await response.json()
            const currentViews = result.success
              ? result.data.views || 0
              : result.views || 0
            setViews(currentViews)

            // 对于非增量访问，也发送浏览量数据到GA（仅首次）
            const gaViewKey = `ga-viewed-${slug}`
            if (!sessionStorage.getItem(gaViewKey)) {
              sendViewCountEvent(slug, currentViews, false) // false表示只是查看，不是新增
              sessionStorage.setItem(gaViewKey, 'true')
            }
          } else {
            setViews(0)
          }
        }
      } catch (error) {
        console.error('Error fetching views:', error)
        setViews(0)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAndTrackViews()
  }, [slug, increment, initialViews])

  if (isLoading || views === null || views < minVisible) {
    return null
  }

  return (
    <>
      {showLeadingDot && (
        <span className='text-stone-300 dark:text-stone-600' aria-hidden='true'>
          ·
        </span>
      )}
      <span
        className={`flex items-center text-gray-500 dark:text-gray-500 ${className}`}
      >
        <Eye className='w-4 h-4 mr-1' />
        <span>{views.toLocaleString()} 次阅读</span>
      </span>
    </>
  )
}
