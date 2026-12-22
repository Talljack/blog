'use client'

import { useEffect } from 'react'
import { siteConfig } from '@/lib/config'

export default function GoogleAnalytics() {
  const GA_MEASUREMENT_ID = siteConfig.analytics?.googleAnalyticsId

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return

    let loaded = false
    const loadGtag = () => {
      if (loaded) return
      loaded = true

      const inject = () => {
        if (document.getElementById('ga-gtag-script')) return
        window.dataLayer = window.dataLayer || []
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push(args)
        }
        window.gtag('js', new Date())
        window.gtag('config', GA_MEASUREMENT_ID, {
          page_title: document.title,
          page_location: window.location.href,
        })

        const script = document.createElement('script')
        script.id = 'ga-gtag-script'
        script.async = true
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
        document.head.appendChild(script)
      }

      const w = window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number }
        ) => number
      }
      if (typeof w.requestIdleCallback === 'function') {
        w.requestIdleCallback(inject, { timeout: 3000 })
      } else {
        globalThis.setTimeout(inject, 1000)
      }
    }

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'keydown',
      'scroll',
    ]
    events.forEach(evt =>
      window.addEventListener(evt, loadGtag, { once: true, passive: true })
    )

    return () => {
      events.forEach(evt => window.removeEventListener(evt, loadGtag))
    }
  }, [GA_MEASUREMENT_ID])

  return null
}

// 用于手动发送页面浏览事件的函数
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', siteConfig.analytics?.googleAnalyticsId, {
      page_path: url,
    })
  }
}

// 用于发送自定义事件的函数
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string
  category: string
  label?: string
  value?: number
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}
