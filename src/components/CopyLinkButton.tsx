'use client'

import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'

interface CopyLinkButtonProps {
  className?: string
}

export default function CopyLinkButton({
  className = '',
}: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  }

  return (
    <button
      type='button'
      onClick={handleCopy}
      aria-label={copied ? '已复制文章链接' : '复制文章链接'}
      title={copied ? '已复制链接' : '复制文章链接'}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-500 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-stone-100 ${className}`}
    >
      {copied ? (
        <Check className='h-4 w-4 text-lime-600 dark:text-lime-400' />
      ) : (
        <Link2 className='h-4 w-4' />
      )}
    </button>
  )
}
