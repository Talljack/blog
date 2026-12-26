'use client'

import { useState } from 'react'
import { CreditCard, Loader2 } from 'lucide-react'

type Props = {
  endpoint: string
  currency: string
  label: string
  variant?: 'primary' | 'secondary'
}

/** POSTs to a Stripe Checkout endpoint and redirects to the hosted payment page. */
export default function CheckoutButton({
  endpoint,
  currency,
  label,
  variant = 'primary',
}: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const start = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currency }),
      })
      const data = (await res.json()) as { url?: string; error?: string }
      if (data.url) {
        window.location.href = data.url
        return
      }
      setError(data.error || '支付通道暂时不可用，请稍后重试')
    } catch {
      setError('网络错误，请稍后重试')
    }
    setLoading(false)
  }

  const base =
    'inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-transform duration-200 active:scale-95 disabled:opacity-60'
  const styles =
    variant === 'primary'
      ? 'bg-stone-950 text-white hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
      : 'border border-stone-300 text-stone-800 hover:border-stone-400 dark:border-white/15 dark:text-stone-200 dark:hover:border-white/30'

  return (
    <span className='relative inline-flex'>
      <button
        type='button'
        onClick={start}
        disabled={loading}
        className={`${base} ${styles}`}
      >
        {loading ? (
          <Loader2 aria-hidden='true' className='h-4 w-4 animate-spin' />
        ) : (
          <CreditCard aria-hidden='true' className='h-4 w-4' />
        )}
        {label}
      </button>
      {error && (
        <span
          role='alert'
          className='absolute left-0 top-full mt-1 w-max max-w-[min(80vw,28rem)] text-xs text-rose-600 dark:text-rose-400'
        >
          {error}
        </span>
      )}
    </span>
  )
}
