'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

interface ArticleEnhancerProps {
  html: string
}

const COPY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`
const CHECK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`

export default function ArticleEnhancer({ html }: ArticleEnhancerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  )

  // 1. 为每个代码块注入图标复制按钮 + 为正文图片绑定点击放大
  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const pres = Array.from(root.querySelectorAll('pre'))
    const createdButtons: HTMLButtonElement[] = []

    pres.forEach(pre => {
      if (pre.querySelector('.code-copy-btn')) return
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'code-copy-btn'
      btn.setAttribute('aria-label', '复制代码')
      btn.setAttribute('title', '复制代码')
      btn.innerHTML = COPY_SVG

      let timer: number | undefined
      btn.addEventListener('click', async () => {
        const codeText =
          pre.querySelector('code')?.textContent || pre.textContent || ''
        try {
          await navigator.clipboard.writeText(codeText)
          btn.innerHTML = CHECK_SVG
          btn.setAttribute('data-copied', 'true')
          btn.setAttribute('aria-label', '已复制')
          if (timer) window.clearTimeout(timer)
          timer = window.setTimeout(() => {
            btn.innerHTML = COPY_SVG
            btn.removeAttribute('data-copied')
            btn.setAttribute('aria-label', '复制代码')
          }, 1500)
        } catch {
          // 忽略剪贴板权限错误
        }
      })

      pre.appendChild(btn)
      createdButtons.push(btn)
    })

    const handleImageClick = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (target && target.tagName === 'IMG') {
        const img = target as HTMLImageElement
        if (img.src) {
          setLightbox({ src: img.src, alt: img.alt || '' })
        }
      }
    }

    root.addEventListener('click', handleImageClick)
    return () => {
      root.removeEventListener('click', handleImageClick)
      createdButtons.forEach(btn => btn.remove())
    }
  }, [html])

  // 2. 灯箱 Esc 关闭与滚动锁定
  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox])

  return (
    <>
      <article className='prose reading-mode'>
        <div
          ref={containerRef}
          dangerouslySetInnerHTML={{ __html: html }}
          className='prose max-w-none'
        />
      </article>

      {lightbox && (
        <div
          role='dialog'
          aria-modal='true'
          aria-label={lightbox.alt || '图片预览'}
          onClick={() => setLightbox(null)}
          className='fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8 cursor-zoom-out'
        >
          <button
            type='button'
            aria-label='关闭大图'
            onClick={() => setLightbox(null)}
            className='fixed top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors'
          >
            <X className='w-5 h-5' />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={e => e.stopPropagation()}
            className='max-w-[95vw] max-h-[85vh] object-contain rounded-xl shadow-2xl cursor-default'
          />
          {lightbox.alt && (
            <p className='mt-3 text-xs sm:text-sm text-gray-200 text-center max-w-2xl'>
              {lightbox.alt}
            </p>
          )}
        </div>
      )}
    </>
  )
}
