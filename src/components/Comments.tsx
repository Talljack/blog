'use client'

import { useEffect, useState } from 'react'
import { Loader2, MessageCircle, Send } from 'lucide-react'

interface BlogComment {
  id: string
  author: string
  content: string
  createdAt: string
}

interface CommentsProps {
  slug: string
  title: string
}

function formatCommentTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Comments({ slug }: CommentsProps) {
  const [comments, setComments] = useState<BlogComment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    fetch(`/api/comments?slug=${encodeURIComponent(slug)}`)
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!active) return
        if (Array.isArray(json?.data?.comments)) {
          setComments(json.data.comments)
        }
        try {
          const savedAuthor = localStorage.getItem('blog:comment:author')
          if (savedAuthor) setAuthor(savedAuthor)
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)

    const trimmedAuthor = author.trim()
    const trimmedContent = content.trim()

    if (!trimmedAuthor) {
      setError('请先填写一个昵称')
      return
    }
    if (trimmedContent.length < 2) {
      setError('评论内容至少 2 个字')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          author: trimmedAuthor,
          content: trimmedContent,
          website,
        }),
      })

      const json = await res.json()
      if (!res.ok || !json?.success) {
        setError(json?.error || '发送失败，请稍后重试')
        return
      }

      if (json.data?.comment && json.data.comment.id !== 'ignored') {
        setComments(prev => [json.data.comment, ...prev])
      }
      setContent('')
      setSuccessMsg('评论已发布')
      setTimeout(() => setSuccessMsg(null), 2500)

      try {
        localStorage.setItem('blog:comment:author', trimmedAuthor)
      } catch {
        // ignore
      }
    } catch {
      setError('网络错误，请检查连接后重试')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className='mt-8' aria-label='文章评论'>
      <div className='mb-5 flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2'>
          <MessageCircle className='h-4 w-4 text-lime-600 dark:text-lime-400' />
          <h3 className='heading-font text-base font-semibold text-stone-900 dark:text-stone-100'>
            评论
            <span className='ml-1.5 text-sm font-normal tabular-nums text-stone-500 dark:text-stone-400'>
              ({comments.length})
            </span>
          </h3>
        </div>
        <span className='text-xs text-stone-400 dark:text-stone-500'>
          无需登录 · 填昵称即可留言
        </span>
      </div>

      {/* 评论表单 */}
      <form
        onSubmit={handleSubmit}
        className='mb-8 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.025]'
      >
        {/* Honeypot for spam bots */}
        <input
          type='text'
          name='website'
          value={website}
          onChange={e => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete='off'
          className='hidden'
          aria-hidden='true'
        />

        <div className='mb-3'>
          <input
            type='text'
            value={author}
            onChange={e => setAuthor(e.target.value)}
            maxLength={30}
            placeholder='你的昵称'
            aria-label='你的昵称'
            disabled={isSubmitting}
            className='w-full rounded-lg border border-stone-200/90 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-500/70 dark:border-white/10 dark:bg-stone-900/80 dark:text-stone-100 dark:placeholder-stone-500 sm:w-64'
          />
        </div>

        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          onKeyDown={e => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              handleSubmit(e)
            }
          }}
          rows={3}
          maxLength={1000}
          placeholder='写下你的想法、问题或踩坑经历（⌘ + Enter 快捷发送）...'
          aria-label='评论内容'
          disabled={isSubmitting}
          className='w-full resize-y rounded-lg border border-stone-200/90 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-500/70 dark:border-white/10 dark:bg-stone-900/80 dark:text-stone-100 dark:placeholder-stone-500'
        />

        <div className='mt-3 flex flex-wrap items-center justify-between gap-2'>
          <div className='text-xs'>
            {error ? (
              <span className='text-red-600 dark:text-red-400'>{error}</span>
            ) : successMsg ? (
              <span className='text-lime-700 dark:text-lime-400'>
                {successMsg}
              </span>
            ) : (
              <span className='tabular-nums text-stone-400 dark:text-stone-500'>
                {content.length} / 1000
              </span>
            )}
          </div>

          <button
            type='submit'
            disabled={
              isSubmitting || !author.trim() || content.trim().length < 2
            }
            className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
          >
            {isSubmitting ? (
              <Loader2 className='h-3.5 w-3.5 animate-spin' />
            ) : (
              <Send className='h-3.5 w-3.5' />
            )}
            发送评论
          </button>
        </div>
      </form>

      {/* 评论列表 */}
      {isLoading ? (
        <div className='flex items-center justify-center py-8 text-xs text-stone-400'>
          <Loader2 className='mr-2 h-4 w-4 animate-spin' />
          加载评论中...
        </div>
      ) : comments.length === 0 ? (
        <div className='rounded-xl border border-dashed border-stone-200 py-8 text-center text-sm text-stone-500 dark:border-white/10 dark:text-stone-400'>
          还没有评论，欢迎抢个沙发。
        </div>
      ) : (
        <ul className='divide-y divide-stone-200/70 dark:divide-white/10'>
          {comments.map(item => (
            <li key={item.id} className='py-4 first:pt-0'>
              <div className='flex items-start gap-3'>
                <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-100/80 text-xs font-semibold text-lime-900 dark:bg-lime-950/60 dark:text-lime-300'>
                  {item.author.slice(0, 1).toUpperCase()}
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='flex flex-wrap items-baseline gap-x-2 gap-y-0.5'>
                    <span className='text-sm font-medium text-stone-900 dark:text-stone-100'>
                      {item.author}
                    </span>
                    <time
                      dateTime={item.createdAt}
                      className='code-font text-[11px] text-stone-400 dark:text-stone-500'
                    >
                      {formatCommentTime(item.createdAt)}
                    </time>
                  </div>
                  <p className='mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-stone-700 dark:text-stone-300'>
                    {item.content}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
