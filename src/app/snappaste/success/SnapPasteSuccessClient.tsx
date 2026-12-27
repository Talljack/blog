'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

type LicenseResponse = { licenseKey?: string; email?: string; error?: string }

function SuccessContent() {
  const params = useSearchParams()
  const sessionId = params.get('session_id') || ''
  const isZh = params.get('lang') !== 'en'
  const t = (zh: string, en: string) => (isZh ? zh : en)

  const [data, setData] = useState<LicenseResponse | null>(
    sessionId
      ? null
      : { error: t('缺少订单参数 session_id', 'Missing checkout session_id') }
  )
  const [loading, setLoading] = useState(Boolean(sessionId))
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!sessionId) return
    let cancelled = false
    fetch(`/api/snappaste/license?session_id=${encodeURIComponent(sessionId)}`)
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
  }, [sessionId, isZh])

  const copy = async () => {
    if (!data?.licenseKey) return
    await navigator.clipboard.writeText(data.licenseKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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
              : t('无法获取激活码', 'Unable to load your license key')}
        </h1>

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
