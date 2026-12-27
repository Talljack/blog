'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Loader2, QrCode, X } from 'lucide-react'

type Props = {
  channel: 'wxpay' | 'alipay'
  open: boolean
  onClose: () => void
}

type OrderState = {
  orderId: string
  statusToken: string
  qrcodeUrl: string
  amount: string
}

export default function LtzfCheckoutModal({ channel, open, onClose }: Props) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState<OrderState | null>(null)
  const [licenseKey, setLicenseKey] = useState('')
  const [copied, setCopied] = useState(false)

  const channelName = channel === 'wxpay' ? '微信支付' : '支付宝'
  const accentText =
    channel === 'wxpay'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-sky-600 dark:text-sky-400'

  useEffect(() => {
    if (!open || !order || licenseKey) return
    let cancelled = false
    const poll = async () => {
      try {
        const res = await fetch(
          `/api/snappaste/ltzf/status?order=${encodeURIComponent(order.orderId)}&token=${encodeURIComponent(order.statusToken)}`,
          { cache: 'no-store' }
        )
        const data = (await res.json()) as {
          paid?: boolean
          licenseKey?: string
          error?: string
        }
        if (!cancelled && data.paid && data.licenseKey) {
          setLicenseKey(data.licenseKey)
        }
      } catch {
        // Keep polling on transient network blips.
      }
    }
    const timer = setInterval(poll, 3000)
    return () => {
      cancelled = true
      clearInterval(timer)
    }
  }, [open, order, licenseKey])

  if (!open) return null

  const createOrder = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/snappaste/ltzf/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, email: email.trim() }),
      })
      const data = (await res.json()) as OrderState & { error?: string }
      if (!res.ok || !data.qrcodeUrl) {
        setError(data.error || `${channelName}暂时不可用，请稍后重试`)
      } else {
        setOrder({
          orderId: data.orderId,
          statusToken: data.statusToken,
          qrcodeUrl: data.qrcodeUrl,
          amount: data.amount,
        })
      }
    } catch {
      setError('网络错误，请稍后重试')
    }
    setLoading(false)
  }

  const copyKey = async () => {
    if (!licenseKey) return
    await navigator.clipboard.writeText(licenseKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={`SnapPaste Pro ${channelName}`}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm'
    >
      <div className='relative w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-stone-900'>
        <button
          type='button'
          onClick={onClose}
          aria-label='关闭弹窗'
          className='absolute right-4 top-4 rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/10 dark:hover:text-stone-200'
        >
          <X aria-hidden='true' className='h-4 w-4' />
        </button>

        <p
          className={`code-font text-xs font-semibold tracking-[0.12em] ${accentText}`}
        >
          {channelName} · 终身买断
        </p>
        <h3 className='heading-font mt-1 text-xl font-semibold text-stone-950 dark:text-stone-100'>
          SnapPaste Pro · ¥68
        </h3>

        {licenseKey ? (
          <div className='mt-5'>
            <p className='text-sm font-medium text-emerald-600 dark:text-emerald-400'>
              支付成功！这是你的激活码（最多 2 台 Mac）：
            </p>
            <div className='mt-3 rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-white/10 dark:bg-black/40'>
              <code className='code-font block break-all text-xs leading-5 text-stone-800 dark:text-stone-200'>
                {licenseKey}
              </code>
            </div>
            <button
              type='button'
              onClick={copyKey}
              className='mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white dark:bg-lime-300 dark:text-stone-950'
            >
              {copied ? (
                <Check aria-hidden='true' className='h-4 w-4' />
              ) : (
                <Copy aria-hidden='true' className='h-4 w-4' />
              )}
              {copied ? '已复制激活码' : '复制激活码'}
            </button>
            <p className='mt-3 text-xs leading-5 text-stone-500 dark:text-stone-400'>
              打开 SnapPaste → 设置 → 授权与数据 → 粘贴激活即可。
              {email.includes('@') ? ` 备份邮件已发送至 ${email}。` : ''}
            </p>
          </div>
        ) : order ? (
          <div className='mt-5 flex flex-col items-center text-center'>
            <div className='overflow-hidden rounded-xl border border-stone-200 bg-white p-3'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={order.qrcodeUrl}
                alt={`${channelName}收款二维码`}
                width={220}
                height={220}
                className='h-[220px] w-[220px] object-contain'
              />
            </div>
            <p className='mt-4 flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-200'>
              <Loader2
                aria-hidden='true'
                className='h-4 w-4 animate-spin text-stone-400'
              />
              请使用{channelName}扫描二维码付款 ¥{order.amount}
            </p>
            <p className='mt-1 text-xs text-stone-500 dark:text-stone-400'>
              支付完成后页面将自动展示你的激活码（订单号：{order.orderId}）
            </p>
          </div>
        ) : (
          <div className='mt-5 space-y-4'>
            <div>
              <label
                htmlFor='ltzf-email'
                className='block text-xs font-medium text-stone-600 dark:text-stone-300'
              >
                接收激活码备份的邮箱（选填）
              </label>
              <input
                id='ltzf-email'
                type='email'
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder='name@example.com'
                className='mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-500 focus:outline-none dark:border-white/15 dark:bg-black/30 dark:text-stone-100'
              />
            </div>
            {error && (
              <p
                role='alert'
                className='text-xs leading-5 text-rose-600 dark:text-rose-400'
              >
                {error}
              </p>
            )}
            <button
              type='button'
              onClick={createOrder}
              disabled={loading}
              className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95 disabled:opacity-60 dark:bg-lime-300 dark:text-stone-950'
            >
              {loading ? (
                <Loader2 aria-hidden='true' className='h-4 w-4 animate-spin' />
              ) : (
                <QrCode aria-hidden='true' className='h-4 w-4' />
              )}
              生成{channelName}二维码 · ¥68
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
