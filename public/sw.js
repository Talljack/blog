// Lightweight, Next.js App Router-safe Service Worker for PWA
const STATIC_CACHE = 'blog-pwa-static-v2.0.0'
const PAGE_CACHE = 'blog-pwa-pages-v2.0.0'

const PRECACHE_URLS = [
  '/favicon.ico',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
  '/apple-touch-icon.png',
  '/site.webmanifest',
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .catch(() => {})
  )
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key !== STATIC_CACHE && key !== PAGE_CACHE)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const { request } = event

  // Only handle same-origin GET requests
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // NEVER intercept Next.js App Router RSC payloads, prefetches, API routes, or HMR.
  // Letting the browser & Next.js router handle these directly prevents tab-switching lag
  // and HTML/RSC cache poisoning.
  if (
    request.headers.get('RSC') === '1' ||
    request.headers.get('Next-Router-Prefetch') === '1' ||
    request.headers.get('Next-Router-State-Tree') ||
    url.searchParams.has('_rsc') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/_next/webpack-hmr')
  ) {
    return
  }

  // Immutable Next.js build assets: cache-first, no redundant revalidation
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request)
        if (cached) return cached
        const response = await fetch(request)
        if (response.ok) {
          cache.put(request, response.clone())
        }
        return response
      })
    )
    return
  }

  // Same-origin images/icons: stale-while-revalidate
  if (request.destination === 'image') {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request)
        const networkPromise = fetch(request)
          .then(response => {
            if (response.ok) {
              cache.put(request, response.clone())
            }
            return response
          })
          .catch(() => cached)
        return cached || networkPromise
      })
    )
    return
  }

  // Top-level HTML document navigations: network-first with offline cache fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(PAGE_CACHE).then(cache => cache.put(request, copy))
          }
          return response
        })
        .catch(async () => {
          const cached = await caches.match(request)
          return cached || getOfflinePage()
        })
    )
  }
})

self.addEventListener('message', event => {
  const { type, payload } = event.data || {}

  if (type === 'SKIP_WAITING') {
    self.skipWaiting()
  } else if (type === 'CACHE_CLEAN') {
    caches.keys().then(keys => {
      const targets = payload?.pattern
        ? keys.filter(k => k.includes(payload.pattern))
        : [PAGE_CACHE]
      return Promise.all(targets.map(k => caches.delete(k)))
    })
  } else if (type === 'CACHE_STATUS' && event.ports?.[0]) {
    getCacheStatus().then(status => {
      event.ports[0].postMessage({ type: 'CACHE_STATUS', payload: status })
    })
  }
})

async function getCacheStatus() {
  const keys = await caches.keys()
  const status = {}
  for (const name of keys) {
    const cache = await caches.open(name)
    status[name] = (await cache.keys()).length
  }
  return status
}

function getOfflinePage() {
  return new Response(
    `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>离线模式 - Talljack</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; padding: 24px; background: #faf9f5; color: #1c1917; text-align: center; }
    .box { max-width: 380px; margin: 80px auto; padding: 32px; border-radius: 12px; background: #fff; border: 1px solid #e7e5e4; }
    button { margin-top: 16px; padding: 10px 20px; border: 0; border-radius: 8px; background: #1c1917; color: #fff; font-size: 14px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="box">
    <h1>当前处于离线模式</h1>
    <p>无法连接到网络，恢复联网后点击下方按钮重试。</p>
    <button onclick="window.location.reload()">重试连接</button>
  </div>
</body>
</html>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    }
  )
}
