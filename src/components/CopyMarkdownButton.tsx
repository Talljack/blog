'use client'

import { useState } from 'react'
import { Check, FileText } from 'lucide-react'

interface CopyMarkdownButtonProps {
  title: string
  slug: string
  markdown: string
  className?: string
}

export default function CopyMarkdownButton({
  title,
  slug,
  markdown,
  className = '',
}: CopyMarkdownButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      const origin =
        typeof window !== 'undefined'
          ? window.location.origin
          : 'https://talljack.me'
      const payload = `# ${title}\n\n> 原文链接：${origin}/blog/${slug}\n\n${markdown.trim()}\n`
      await navigator.clipboard.writeText(payload)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore if clipboard unavailable
    }
  }

  return (
    <button
      type='button'
      onClick={handleCopy}
      aria-label={copied ? '已复制 Markdown 全文' : '复制 Markdown 全文'}
      title={
        copied
          ? '已复制 Markdown'
          : '复制全文为 Markdown（方便投喂 AI 或记笔记）'
      }
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-500 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-stone-100 ${className}`}
    >
      {copied ? (
        <Check className='h-4 w-4 text-lime-600 dark:text-lime-400' />
      ) : (
        <FileText className='h-4 w-4' />
      )}
    </button>
  )
}
