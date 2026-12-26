'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'

interface LicenseResponse {
  licenseKey?: string
  email?: string
  plan?: string
  error?: string
}

function KeyBoxSuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id') || ''
  const langParam = searchParams.get('lang')
  const isZh = langParam ? langParam === 'zh' : true

  const [data, setData] = useState<LicenseResponse | null>(
    sessionId
      ? null
      : {
          error: isZh
            ? '缺少订单参数 session_id'
            : 'Missing checkout session_id',
        }
  )
  const [loading, setLoading] = useState(Boolean(sessionId))
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!sessionId) return
    let cancelled = false
    fetch(`/api/keybox/license?session_id=${encodeURIComponent(sessionId)}`)
      .then(r => r.json())
      .then((json: LicenseResponse) => {
        if (!cancelled) setData(json)
      })
      .catch(() => {
        if (!cancelled) {
          setData({
            error: isZh
              ? '获取激活码失败，请刷新重试或联系 yugang.cao12@gmail.com'
              : 'Failed to retrieve license key. Refresh or email yugang.cao12@gmail.com',
          })
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [sessionId, isZh])

  const copyKey = async () => {
    if (!data?.licenseKey) return
    await navigator.clipboard.writeText(data.licenseKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className='min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6 py-16'>
      <div className='max-w-xl w-full rounded-2xl bg-white/[0.04] border border-white/10 p-8 shadow-2xl'>
        <div className='text-xs font-semibold text-blue-400 uppercase tracking-wider'>
          KeyBox Pro · macOS Lifetime
        </div>
        <h1 className='mt-2 text-2xl font-bold text-white'>
          {loading
            ? isZh
              ? '正在签发你的离线激活码…'
              : 'Issuing your offline license key…'
            : data?.licenseKey
              ? isZh
                ? '感谢购买！你的 KeyBox Pro 激活码已生成'
                : 'Thank you! Your KeyBox Pro license key is ready'
              : isZh
                ? '无法获取激活码'
                : 'Unable to retrieve license key'}
        </h1>

        {loading ? (
          <p className='mt-4 text-sm text-slate-400'>
            {isZh
              ? '正在校验订单并签发 Ed25519 离线授权，请稍候…'
              : 'Verifying your order and signing your Ed25519 offline license…'}
          </p>
        ) : data?.licenseKey ? (
          <>
            <p className='mt-2 text-sm text-slate-300'>
              {isZh ? '授权邮箱：' : 'Licensed to: '}
              <span className='font-mono text-white'>{data.email}</span>
              {isZh
                ? '（已同时发送备份邮件，请妥善保存此离线激活码）'
                : ' (a backup copy has been emailed to you — keep it safe for future Macs)'}
            </p>

            <div className='mt-5 rounded-xl bg-black/50 border border-blue-500/40 p-4'>
              <div className='text-[11px] text-slate-400 mb-1.5'>
                {isZh
                  ? 'KeyBox Pro 离线激活码（Ed25519 签名）'
                  : 'KeyBox Pro Offline License Key (Ed25519 Signed)'}
              </div>
              <code className='block text-xs text-blue-200 break-all select-all leading-relaxed'>
                {data.licenseKey}
              </code>
              <button
                type='button'
                onClick={copyKey}
                className='mt-3 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition'
              >
                {copied
                  ? isZh
                    ? '✓ 已复制激活码'
                    : '✓ Copied License Key'
                  : isZh
                    ? '一键复制激活码'
                    : 'Copy License Key'}
              </button>
            </div>

            <ol className='mt-6 space-y-2 text-xs text-slate-300 list-decimal list-inside'>
              <li>
                {isZh
                  ? '打开 Mac 上的 KeyBox（如未安装，可先下载最新版公证 DMG）'
                  : 'Open KeyBox on your Mac (or download the notarized DMG below)'}
              </li>
              <li>
                {isZh
                  ? '点击左下角「设置」→「KeyBox Pro」→「激活 / 升级 Pro」'
                  : 'Go to Settings → KeyBox Pro → Upgrade / Activate'}
              </li>
              <li>
                {isZh ? (
                  <>
                    粘贴上方 <code className='text-blue-300'>KBX1....</code>{' '}
                    激活码并点击「立即激活」，1 秒永久解锁
                  </>
                ) : (
                  <>
                    Paste your <code className='text-blue-300'>KBX1....</code>{' '}
                    key and click Activate for instant offline unlock
                  </>
                )}
              </li>
            </ol>
          </>
        ) : (
          <p className='mt-4 text-sm text-red-400'>{data?.error}</p>
        )}

        <div className='mt-8 flex items-center gap-3'>
          <a
            href='/downloads/keybox/KeyBox-0.6.0-macOS.dmg'
            download='KeyBox-0.6.0-macOS.dmg'
            className='px-4 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition'
          >
            {isZh ? '下载 macOS v0.6.0 DMG ↓' : 'Download macOS v0.6.0 DMG ↓'}
          </a>
          <Link
            href='/keybox'
            className='px-4 py-2 rounded-full text-xs font-semibold text-slate-400 hover:text-white transition'
          >
            {isZh ? '返回 KeyBox 主页' : 'Back to KeyBox'}
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function KeyBoxSuccessPage() {
  return (
    <Suspense fallback={null}>
      <KeyBoxSuccessContent />
    </Suspense>
  )
}
