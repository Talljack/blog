'use client'

import { useState } from 'react'
import { Mail, Check, AlertCircle, Loader2 } from 'lucide-react'
import { useLocale } from './LocaleProvider'

interface NewsletterProps {
  className?: string
  variant?: 'default' | 'minimal' | 'card'
  title?: string
  description?: string
}

export default function Newsletter({
  className = '',
  variant = 'default',
  title = '订阅我的博客',
  description = '获取最新文章和技术分享，不定期发送，绝不骚扰。',
}: NewsletterProps) {
  const { isZh } = useLocale()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      setStatus('error')
      setMessage('请输入有效的邮箱地址')
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('订阅成功！欢迎加入我们的社区。')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.message || '订阅失败，请稍后重试。')
      }
    } catch {
      setStatus('error')
      setMessage('网络错误，请检查连接后重试。')
    }
  }

  if (variant === 'minimal') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <form
          onSubmit={handleSubmit}
          noValidate
          className='flex items-center gap-2'
        >
          <input
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder='输入邮箱订阅'
            className='rounded-lg border border-stone-300/80 bg-white px-3 py-1.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-500 dark:border-white/15 dark:bg-stone-900 dark:text-stone-100'
            disabled={status === 'loading'}
          />
          <button
            type='submit'
            disabled={status === 'loading' || status === 'success'}
            className='flex items-center justify-center rounded-lg bg-stone-950 p-2 text-white transition-colors hover:bg-stone-800 disabled:opacity-50 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
          >
            {status === 'loading' ? (
              <Loader2 className='h-4 w-4 animate-spin' />
            ) : status === 'success' ? (
              <Check className='h-4 w-4' />
            ) : (
              <Mail className='h-4 w-4' />
            )}
          </button>
        </form>

        {message && (
          <span
            className={`text-sm ${
              status === 'success'
                ? 'text-lime-700 dark:text-lime-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {message}
          </span>
        )}
      </div>
    )
  }

  if (variant === 'card') {
    return (
      <div
        className={`rounded-xl border border-stone-200/80 bg-stone-100/70 p-6 dark:border-white/10 dark:bg-white/[0.03] ${className}`}
      >
        <div className='flex flex-col gap-4 sm:flex-row sm:items-start'>
          <div className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lime-300/80 text-stone-950 dark:bg-lime-300'>
            <Mail className='h-5 w-5' />
          </div>

          <div className='flex-1'>
            <h3 className='heading-font mb-1.5 text-lg font-semibold text-stone-950 dark:text-stone-100'>
              {title}
            </h3>
            <p className='mb-4 text-sm leading-6 text-stone-600 dark:text-stone-400'>
              {description}
            </p>

            <form onSubmit={handleSubmit} noValidate className='space-y-3'>
              <div className='flex flex-col gap-2 sm:flex-row'>
                <input
                  type='email'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder='your@email.com'
                  className='flex-1 rounded-lg border border-stone-300/80 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-500 dark:border-white/15 dark:bg-stone-900 dark:text-stone-100'
                  disabled={status === 'loading' || status === 'success'}
                />
                <button
                  type='submit'
                  disabled={status === 'loading' || status === 'success'}
                  className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-50 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                >
                  {status === 'loading' ? (
                    <Loader2 className='h-4 w-4 animate-spin' />
                  ) : status === 'success' ? (
                    <Check className='h-4 w-4' />
                  ) : (
                    <Mail className='h-4 w-4' />
                  )}
                  {status === 'success'
                    ? isZh
                      ? '已订阅'
                      : 'Subscribed'
                    : isZh
                      ? '订阅'
                      : 'Subscribe'}
                </button>
              </div>

              {message && (
                <div
                  className={`flex items-center gap-2 text-sm ${
                    status === 'success'
                      ? 'text-lime-700 dark:text-lime-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {status === 'error' && <AlertCircle className='h-4 w-4' />}
                  {status === 'success' && <Check className='h-4 w-4' />}
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Default variant (aligned to warm editorial design system)
  return (
    <div
      className={`rounded-xl border border-stone-200/80 bg-stone-100/70 p-6 dark:border-white/10 dark:bg-white/[0.03] ${className}`}
    >
      <div className='mb-6 text-center'>
        <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime-300/80 text-stone-950 dark:bg-lime-300'>
          <Mail className='h-6 w-6' />
        </div>

        <h3 className='heading-font mb-2 text-xl font-semibold text-stone-950 dark:text-stone-100'>
          {title}
        </h3>
        <p className='text-sm text-stone-600 dark:text-stone-400'>
          {description}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className='space-y-4'>
        <div>
          <input
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder='输入您的邮箱地址'
            className='w-full rounded-lg border border-stone-300/80 bg-white px-4 py-3 text-sm text-stone-900 placeholder-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500 dark:border-white/15 dark:bg-stone-900 dark:text-stone-100'
            disabled={status === 'loading' || status === 'success'}
          />
        </div>

        <button
          type='submit'
          disabled={status === 'loading' || status === 'success'}
          className='flex w-full items-center justify-center gap-2 rounded-lg bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-50 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
        >
          {status === 'loading' ? (
            <>
              <Loader2 className='h-4 w-4 animate-spin' />
              订阅中...
            </>
          ) : status === 'success' ? (
            <>
              <Check className='h-4 w-4' />
              订阅成功
            </>
          ) : (
            <>
              <Mail className='h-4 w-4' />
              立即订阅
            </>
          )}
        </button>

        {message && (
          <div
            className={`flex items-center justify-center gap-2 text-sm ${
              status === 'success'
                ? 'text-lime-700 dark:text-lime-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {status === 'error' && <AlertCircle className='h-4 w-4' />}
            {status === 'success' && <Check className='h-4 w-4' />}
            {message}
          </div>
        )}
      </form>

      <div className='mt-4 text-center'>
        <p className='text-xs text-stone-500 dark:text-stone-400'>
          保护隐私，不发垃圾邮件，随时可一键退订
        </p>
      </div>
    </div>
  )
}

interface SidebarNewsletterProps {
  className?: string
}

export function SidebarNewsletter({ className = '' }: SidebarNewsletterProps) {
  return (
    <Newsletter
      variant='card'
      title='订阅更新'
      description='获取最新技术文章推送'
      className={className}
    />
  )
}

interface FooterNewsletterProps {
  className?: string
}

export function FooterNewsletter({ className = '' }: FooterNewsletterProps) {
  return <Newsletter variant='minimal' className={className} />
}
