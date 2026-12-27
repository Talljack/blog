'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { Check, Copy, Loader2 } from 'lucide-react'

type LicenseResponse = { licenseKey?: string; email?: string; error?: string }

function SuccessContent() {
  const params = useSearchParams()
  const sessionId = params.get('session_id') || ''
  const initialAfdianOrder = params.get('afdian_order') || ''
  const isZh = params.get('lang') !== 'en'
  const t = (zh: string, en: string) => (isZh ? zh : en)

  const [data, setData] = useState<LicenseResponse | null>(null)
  const [loading, setLoading] = useState(
    Boolean(sessionId || initialAfdianOrder)
  )
  const [afdianOrder, setAfdianOrder] = useState(initialAfdianOrder)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!sessionId && !initialAfdianOrder) return
    let cancelled = false
    const url = sessionId
      ? `/api/snappaste/license?session_id=${encodeURIComponent(sessionId)}`
      : `/api/snappaste/afdian/claim?order=${encodeURIComponent(initialAfdianOrder)}`
    fetch(url)
      .then(r => r.json())
      .then((json: LicenseResponse) => !cancelled && setData(json))
      .catch(
        () =>
          !cancelled &&
          setData({
            error: isZh
              ? '获取激活码失败，请刷新重试或联系 support@talljack.com'
              : 'Could not load your license key. Refresh or email support@talljack.com',
          })
      )
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [sessionId, initialAfdianOrder, isZh])

  const claimAfdian = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = afdianOrder.trim()
    if (!clean) return
    setLoading(true)
    setData(null)
    try {
      const res = await fetch(
        `/api/snappaste/afdian/claim?order=${encodeURIComponent(clean)}`
      )
      const json = (await res.json()) as LicenseResponse
      setData(json)
    } catch {
      setData({ error: '网络错误，请稍后重试' })
    }
    setLoading(false)
  }

  const copy = async () => {
    if (!data?.licenseKey) return
    await navigator.clipboard.writeText(data.licenseKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const showAfdianClaimForm = !sessionId && !data?.licenseKey

  return (
    <div className='mx-auto max-w-2xl px-6 pb-24 pt-10 sm:px-8'>
      <section className='rounded-2xl border border-stone-200/80 bg-white p-7 shadow-[0_12px_40px_rgba(28,25,23,0.06)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none sm:p-9'>
        <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          SNAPPASTE PRO · LIFETIME
        </p>
        <h1 className='heading-font mt-2 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
          {loading
            ? t('正在签发你的激活码…', 'Issuing your license key…')
            : data?.licenseKey
              ? t(
                  '感谢购买！激活码已生成',
                  'Thank you! Your license key is ready'
                )
              : showAfdianClaimForm
                ? t('爱发电订单自助领取激活码', 'Claim your license key')
                : t('无法获取激活码', 'Unable to load your license key')}
        </h1>

        {showAfdianClaimForm && (
          <form onSubmit={claimAfdian} className='mt-5 space-y-3'>
            <p className='text-sm leading-6 text-stone-600 dark:text-stone-300'>
              在爱发电完成微信 /
              支付宝付款后，粘贴你的爱发电订单号即可立即领取激活码（如果在爱发电备注了邮箱，也会自动发送备份邮件）。
            </p>
            <div className='flex flex-col gap-2.5 sm:flex-row'>
              <input
                type='text'
                value={afdianOrder}
                onChange={e => setAfdianOrder(e.target.value)}
                placeholder='输入爱发电订单号（如 20261227...）'
                className='min-h-11 flex-1 rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-500 focus:outline-none dark:border-white/15 dark:bg-black/30 dark:text-stone-100'
              />
              <button
                type='submit'
                disabled={loading || !afdianOrder.trim()}
                className='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60 dark:bg-lime-300 dark:text-stone-950'
              >
                {loading && (
                  <Loader2
                    aria-hidden='true'
                    className='h-4 w-4 animate-spin'
                  />
                )}
                领取激活码
              </button>
            </div>
          </form>
        )}

        {!loading && data?.licenseKey && (
          <>
            <div className='mt-6 rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-white/10 dark:bg-black/30'>
              <code className='code-font block break-all text-xs leading-5 text-stone-800 dark:text-stone-200'>
                {data.licenseKey}
              </code>
            </div>
            <button
              type='button'
              onClick={copy}
              className='mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white dark:bg-lime-300 dark:text-stone-950'
            >
              {copied ? (
                <Check aria-hidden='true' className='h-4 w-4' />
              ) : (
                <Copy aria-hidden='true' className='h-4 w-4' />
              )}
              {copied
                ? t('已复制', 'Copied')
                : t('复制激活码', 'Copy license key')}
            </button>
            <ol className='mt-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-stone-700 dark:text-stone-300'>
              <li>
                {t(
                  '打开 SnapPaste → 设置 → 授权与数据',
                  'Open SnapPaste → Settings → License & Data'
                )}
              </li>
              <li>
                {t(
                  '粘贴激活码，点击「激活」（首次激活需要联网一次）',
                  'Paste the key and click Activate (needs internet once)'
                )}
              </li>
              <li>
                {t(
                  '一个激活码最多用于 2 台 Mac；换电脑前在旧 Mac 上点「停用此设备」释放名额',
                  'One key works on up to 2 Macs. Deactivate the old Mac before moving to a new one'
                )}
              </li>
            </ol>
            {data.email?.includes('@') && (
              <p className='mt-5 text-xs text-stone-500 dark:text-stone-400'>
                {t(
                  `激活码也已发送到 ${data.email}`,
                  `We also emailed the key to ${data.email}`
                )}
              </p>
            )}
          </>
        )}

        {!loading && data?.error && (
          <p className='mt-5 text-sm leading-6 text-rose-600 dark:text-rose-400'>
            {data.error}
          </p>
        )}

        <div className='mt-8 flex flex-wrap gap-4 border-t border-stone-200/70 pt-5 text-sm dark:border-white/10'>
          <Link
            href='/snappaste'
            className='text-stone-700 underline underline-offset-4 dark:text-stone-300'
          >
            {t('返回 SnapPaste', 'Back to SnapPaste')}
          </Link>
          <a
            href='mailto:support@talljack.com?subject=SnapPaste%20Pro'
            className='text-stone-700 underline underline-offset-4 dark:text-stone-300'
          >
            support@talljack.com
          </a>
        </div>
      </section>
    </div>
  )
}

export default function SnapPasteSuccessClient() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  )
}
