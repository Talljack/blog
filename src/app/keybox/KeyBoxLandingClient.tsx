'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useLocale } from '@/components/LocaleProvider'

const FEATURES = [
  {
    icon: '⏱️',
    zhTitle: '内置标准 2FA 身份验证器',
    enTitle: 'Built-In 2FA Authenticator',
    zhDesc:
      '标准 RFC 6238 TOTP 纯离线生成 6 位动态码，直接替代独立验证器，完美兼容 Stripe / GitHub / Cloudflare，支持自动填充与跨端同步防丢。',
    enDesc:
      'Standard RFC 6238 TOTP generator for Stripe, GitHub, Cloudflare & AWS. Scan QR codes offline, auto-fill 6-digit codes, and sync E2EE across Mac & iPhone.',
  },
  {
    icon: '⚡',
    zhTitle: '任意 App 焦点框 2 秒自动填入 (⌥K → ↩)',
    enTitle: 'Universal Mac Auto-Fill (⌥K → ↩)',
    zhDesc:
      '不仅原生接入 Safari / Chrome 自动填充与 Passkeys，在 T3 Code、Cursor、VS Code、终端等 Electron 输入框中按 ⌥K 搜出密钥回车即安全注入，0.3 秒自动清空/还原剪贴板。',
    enDesc:
      'Native macOS & iOS AutoFill + Passkeys, plus universal ⌥K → ↩ instant paste into T3 Code, Cursor, VS Code & Terminal with 0.3s concealed clipboard restore.',
  },
  {
    icon: '🤖',
    zhTitle: 'AI Agent 零明文代理 (MCP / CLI) + 60+ 前缀识别',
    enTitle: 'Zero-Leak AI Agent MCP & 60+ API Keys',
    zhDesc:
      '自动识别 OpenAI、Anthropic、GitHub、AWS、Stripe、Vercel、Slack、Supabase 等 60+ 密钥与 .env 多行拆条；通过 kb mcp / kb run 内存注入 + 域名白名单 + Touch ID 审批，AI 永远看不到明文。',
    enDesc:
      'Auto-detects 60+ API key formats (OpenAI, Anthropic, GitHub, AWS, Stripe, Vercel, Slack, Supabase) & .env batches. Injects into AI agents via `kb mcp` / `kb run` with domain pinning & Touch ID.',
  },
  {
    icon: '💳',
    zhTitle: 'Apple Wallet 质感银行卡',
    enTitle: 'Apple Wallet-Style Bank Cards',
    zhDesc:
      '深海蓝金属质感银行卡卡片，默认只露末四位，卡号与 CVV 本地加密，复制自动打防历史标记并 30 秒自动清空剪贴板。',
    enDesc:
      'Metallic dark-navy card views with last-4 masking, encrypted card number & CVV, concealed clipboard flags, and automatic 30s pasteboard clearing.',
  },
  {
    icon: '☁️',
    zhTitle: 'Mac ↔ iPhone 端到端加密同步',
    enTitle: 'Mac ↔ iPhone E2EE Sync',
    zhDesc:
      '使用你的 iCloud 钥匙串同步密钥 + AES-256-GCM 密文同步，无自建后端、零第三方 SDK，苹果与开发者均无法解密你的数据。',
    enDesc:
      'End-to-end encrypted via your iCloud Keychain sync key and AES-256-GCM. Zero developer servers, zero analytics SDKs, zero cloud plaintext.',
  },
  {
    icon: '🔓',
    zhTitle: '零锁定 · 开源独立解密与 CSV 迁移',
    enTitle: 'Zero Lock-In & Portable CSV',
    zhDesc:
      '提供 30 行独立 Python 脚本可脱离 KeyBox 解开 .kbvault 备份；支持 Chrome / Apple 密码 / 1Password / Bitwarden 通用 CSV 导入与生物识别导出。',
    enDesc:
      'Standalone Python script decrypts `.kbvault` backups independently. Import & export standard CSVs for Chrome, Apple Passwords, 1Password & Bitwarden.',
  },
]

const COMPARE_ROWS = [
  [
    '零自建服务器 · 断网可用 · 不收集任何数据',
    'Zero backend servers · Offline-first · Zero data collected',
    '✓',
    '✗ (云端托管)',
    '✓',
  ],
  [
    '内置标准 2FA 验证器 + 系统自动填充 6 位码',
    'Built-in 2FA TOTP Authenticator + native AutoFill',
    '✓',
    '✓ (付费)',
    '部分 / 需手动抄',
  ],
  [
    'AI Agent 零明文 MCP / CLI 内存注入与脱敏',
    'Zero-plaintext AI Agent MCP / CLI + live redaction',
    '✓',
    '✗',
    '✗',
  ],
  [
    '平台 API Key 自动读网页域名 + 保存后清剪贴板',
    'Auto-detect browser domain for API keys + clear clipboard',
    '✓',
    '✗',
    '✗',
  ],
  [
    '桌面 / 锁屏小组件 + iOS 18 控制中心 + 离线 OCR',
    'Home/Lock widgets + iOS 18 Control Center + Offline OCR',
    '✓',
    '部分',
    '✗',
  ],
  [
    '独立脚本解开加密备份 + 通用 CSV 随时迁移',
    'Independent backup decryptor + portable CSV import/export',
    '✓',
    '部分',
    '受限',
  ],
  [
    '支持一次性终身买断（无强制年年续费）',
    'One-time Lifetime buyout available (no forced subscription)',
    '✓ (¥68 / $9.99)',
    '✗ (年付订阅)',
    '免费',
  ],
] as const

export default function KeyBoxLandingClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const [buying, setBuying] = useState(false)
  const [buyError, setBuyError] = useState<string | null>(null)
  const isZh = lang === 'zh'

  const handleBuyMacLicense = async () => {
    setBuying(true)
    setBuyError(null)
    try {
      const res = await fetch('/api/keybox/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale: lang }),
      })
      const json = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !json.url) {
        setBuyError(
          json.error || (isZh ? '创建支付会话失败' : 'Failed to start checkout')
        )
        return
      }
      window.location.href = json.url
    } catch {
      setBuyError(
        isZh ? '网络错误，请稍后重试' : 'Network error, please try again'
      )
    } finally {
      setBuying(false)
    }
  }
  const imgPrefix = isZh ? '/keybox/zh' : '/keybox/en'

  return (
    <div
      className='mx-4 sm:mx-6 xl:mx-auto max-w-6xl min-h-screen text-slate-100 rounded-3xl my-6 overflow-hidden border border-white/10'
      style={{
        background:
          'radial-gradient(920px 460px at 50% -6%, rgba(37,99,235,0.24), transparent 62%), linear-gradient(180deg, #070B16 0%, #0B1326 52%, #060912 100%)',
      }}
    >
      {/* Top Bar */}
      <div className='max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-2 border-b border-white/10'>
        <div className='flex items-center gap-2.5 sm:gap-3 font-bold text-base sm:text-lg tracking-tight min-w-0'>
          <Link
            href='/tools'
            className='shrink-0 whitespace-nowrap text-xs font-medium text-slate-400 hover:text-white transition mr-0.5 sm:mr-1'
          >
            <span className='hidden sm:inline'>
              {isZh ? '← 全部应用与工具' : '← All Apps & Tools'}
            </span>
            <span className='sm:hidden'>{isZh ? '← 工具' : '← Tools'}</span>
          </Link>
          <span
            className='w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-xl grid place-items-center text-white font-black text-xs sm:text-sm shadow-lg shadow-blue-600/30'
            style={{ background: 'linear-gradient(135deg, #2563EB, #4F46E5)' }}
          >
            K
          </span>
          <span className='truncate'>KeyBox</span>
        </div>
        <div className='flex items-center gap-2 sm:gap-3 shrink-0'>
          <Link
            href='/keybox/support'
            className='hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-white transition whitespace-nowrap'
          >
            {isZh ? '使用指南' : 'User Guide'}
          </Link>
          <button
            type='button'
            onClick={() => setLang(isZh ? 'en' : 'zh')}
            className='px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition whitespace-nowrap'
          >
            {isZh ? 'EN' : '中文'}
          </button>
          <a
            href='#pricing'
            className='px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold bg-white text-slate-950 hover:opacity-90 transition whitespace-nowrap'
          >
            {isZh ? '查看方案' : 'Pricing'}
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className='max-w-5xl mx-auto px-6 pt-14 pb-12 text-center'>
        <div className='inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-400/25 mb-6'>
          <span>🛡️</span>
          <span>
            {isZh
              ? '零云端明文 · AES-256-GCM 本地加密 · macOS & iOS'
              : 'Zero Cloud Plaintext · AES-256-GCM · macOS & iOS'}
          </span>
        </div>

        <h1 className='text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight'>
          {isZh ? (
            <>
              一库管好密码、2FA、银行卡
              <br />
              <span className='bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent'>
                与 AI Agent 零明文密钥
              </span>
            </>
          ) : (
            <>
              Passwords, 2FA, Cards &amp;
              <br />
              <span className='bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent'>
                Zero-Leak AI Agent Secrets
              </span>
            </>
          )}
        </h1>

        <p className='mt-5 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed'>
          {isZh
            ? '无需注册账号、无需浏览器插件。原生融入 macOS & iOS 自动填充与 Passkeys，内置标准 2FA 身份验证器（兼容 Stripe / GitHub），并通过 kb CLI / MCP 让 AI 在零明文下安全调用开发密钥。'
            : 'No account required. No browser extensions. Native macOS & iOS AutoFill & Passkeys, a built-in RFC 6238 2FA Authenticator, and zero-plaintext CLI/MCP secret injection for AI coding agents.'}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a
            href='/downloads/keybox/KeyBox-0.7.0-macOS.dmg'
            download='KeyBox-0.7.0-macOS.dmg'
            className='px-6 py-2.5 rounded-full text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:opacity-95 transition'
            style={{ background: 'linear-gradient(135deg, #2563EB, #4F46E5)' }}
          >
            {isZh
              ? '下载 macOS 安装包 (Apple 公证 DMG) ↓'
              : 'Download for macOS (Notarized DMG) ↓'}
          </a>
          <a
            href='https://apps.apple.com/app/id6846464778'
            target='_blank'
            rel='noopener noreferrer'
            className='px-6 py-2.5 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/15 text-white transition'
          >
            {isZh ? 'App Store 下载 iOS 版 ↗' : 'Download on App Store ↗'}
          </a>
          <a
            href='https://github.com/Talljack/keybox-mcp'
            target='_blank'
            rel='noopener noreferrer'
            className='px-5 py-2.5 rounded-full text-sm font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition'
          >
            {isZh ? 'GitHub / MCP 技能 ↗' : 'GitHub / MCP Skill ↗'}
          </a>
          <Link
            href='/keybox/support'
            className='px-5 py-2.5 rounded-full text-sm font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition'
          >
            {isZh ? '使用指南' : 'Quick Start'}
          </Link>
        </div>

        <p className='mt-3 text-[11px] text-slate-400'>
          {isZh
            ? 'macOS 14+ (Apple Silicon / Intel) · Apple Developer ID 签名并公证 · 拖入「应用程序」即用，零安全警告'
            : 'macOS 14+ · Signed & Apple Notarized Developer ID build · Drag to Applications with zero Gatekeeper warnings'}
        </p>

        {/* 3 Framed Screenshots */}
        <div className='mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 items-start'>
          {[
            {
              src: `${imgPrefix}/01_vault.png`,
              alt: 'KeyBox Vault & Wallet Cards',
            },
            {
              src: `${imgPrefix}/03_security.png`,
              alt: 'KeyBox Security Shield Card',
            },
            { src: `${imgPrefix}/04_paywall.png`, alt: 'KeyBox Fair Pricing' },
          ].map(shot => (
            <div
              key={shot.src}
              className='rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-slate-950/60'
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1290}
                height={2796}
                sizes='(min-width: 1024px) 320px, (min-width: 640px) 31vw, 90vw'
                priority
                className='w-full h-auto block'
              />
            </div>
          ))}
        </div>
      </section>

      {/* 6 Core Features */}
      <section className='max-w-5xl mx-auto px-6 py-12 border-t border-white/10'>
        <h2 className='text-2xl font-bold text-center text-white mb-2'>
          {isZh ? '为什么选择 KeyBox' : 'Built for Privacy & Daily Speed'}
        </h2>
        <p className='text-center text-xs sm:text-sm text-slate-400 mb-9'>
          {isZh
            ? '一次加密录入，四处零明文复用：浏览器、iPhone、终端与 AI Agent'
            : 'Capture once, reuse everywhere with zero plaintext leaks'}
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {FEATURES.map(f => (
            <div
              key={f.enTitle}
              className='rounded-2xl p-5 bg-white/[0.04] border border-white/10 hover:border-blue-400/40 transition'
            >
              <div className='text-2xl mb-3'>{f.icon}</div>
              <h3 className='text-sm font-bold text-white mb-1.5'>
                {isZh ? f.zhTitle : f.enTitle}
              </h3>
              <p className='text-xs text-slate-300 leading-relaxed'>
                {isZh ? f.zhDesc : f.enDesc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* macOS Desktop + AI Agent MCP Quick Setup */}
      <section className='max-w-5xl mx-auto px-6 py-12 border-t border-white/10'>
        <div className='rounded-2xl p-6 sm:p-8 bg-white/[0.03] border border-white/10'>
          <div className='flex flex-wrap items-center justify-between gap-4 mb-5'>
            <div>
              <h2 className='text-xl font-bold text-white'>
                {isZh
                  ? 'macOS 桌面端与 AI Agent MCP 30 秒接入'
                  : 'macOS Desktop & AI Agent MCP in 30 Seconds'}
              </h2>
              <p className='text-xs sm:text-sm text-slate-400 mt-1'>
                {isZh
                  ? 'Apple 密码装不下的 API Key、.env 与多账号 Token，以及不敢贴给 Claude / Cursor / T3 Code 的密钥，全交给 KeyBox。'
                  : 'Everything Apple Passwords cannot hold: API keys, .env batches, multi-account tokens & zero-plaintext AI agent brokering.'}
              </p>
            </div>
            <a
              href='/downloads/keybox/KeyBox-0.7.0-macOS.dmg'
              download='KeyBox-0.7.0-macOS.dmg'
              className='px-4 py-2 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition'
            >
              {isZh ? '下载 v0.7.0 DMG ↓' : 'Download v0.7.0 DMG ↓'}
            </a>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-xs'>
            <div className='rounded-xl p-4 bg-slate-950/70 border border-white/10'>
              <div className='font-bold text-blue-300 mb-1.5'>
                {isZh
                  ? '1. 一行安装 App + kb CLI'
                  : '1. 1-Line Install (App + CLI)'}
              </div>
              <pre className='mt-1.5 p-2.5 rounded-lg bg-black/60 text-[11px] text-emerald-300 overflow-x-auto font-mono'>
                {`brew install --cask talljack/tap/keybox
# or:
curl -fsSL https://www.talljack.me/keybox/install.sh | sh`}
              </pre>
            </div>
            <div className='rounded-xl p-4 bg-slate-950/70 border border-white/10'>
              <div className='font-bold text-blue-300 mb-1.5'>
                {isZh
                  ? '2. 一键接入全部 AI Agent'
                  : '2. 1-Command Agent MCP + Skill'}
              </div>
              <pre className='mt-1.5 p-2.5 rounded-lg bg-black/60 text-[11px] text-sky-300 overflow-x-auto font-mono'>
                {`kb setup
npx skills add Talljack/keybox-mcp`}
              </pre>
            </div>
            <div className='rounded-xl p-4 bg-slate-950/70 border border-white/10'>
              <div className='font-bold text-blue-300 mb-1.5'>
                {isZh
                  ? '3. 防泄漏拦截 + 零落盘推云端'
                  : '3. Leak Guard & Cloud Sync'}
              </div>
              <pre className='mt-1.5 p-2.5 rounded-lg bg-black/60 text-[11px] text-indigo-300 overflow-x-auto font-mono'>
                {`kb scan && kb init && kb trust
kb guard install
kb push vercel --env prod`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Self-Verification Security Banner */}
      <section
        id='verify-security'
        className='max-w-5xl mx-auto px-6 py-12 border-t border-white/10'
      >
        <div className='rounded-2xl p-6 sm:p-8 bg-blue-950/35 border border-blue-400/20'>
          <h2 className='text-xl font-bold text-white mb-2'>
            {isZh
              ? '不靠口头承诺，4 步亲自验证 KeyBox 的安全边界'
              : 'Don’t Trust Claims — Verify KeyBox Yourself in 4 Steps'}
          </h2>
          <p className='text-xs sm:text-sm text-slate-300 mb-6'>
            {isZh
              ? '安全工具必须经得起抓包、断网与离线恢复的检验。'
              : 'Real security is verifiable offline, on the wire, and without vendor lock-in.'}
          </p>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-200'>
            <div className='rounded-xl p-4 bg-white/[0.04] border border-white/10'>
              <div className='font-bold text-blue-300 mb-1'>
                1. {isZh ? '断网 / 抓包 0 外连' : '0 External Servers'}
              </div>
              <p className='text-slate-300 leading-relaxed'>
                {isZh
                  ? '开启飞行模式或用 Little Snitch 监控：除系统 iCloud 同步外 0 条网络请求，App Store 隐私标签「不收集任何数据」。'
                  : 'Use Airplane Mode or Little Snitch: zero developer servers, zero analytics SDKs, and App Store “Data Not Collected”.'}
              </p>
            </div>
            <div className='rounded-xl p-4 bg-white/[0.04] border border-white/10'>
              <div className='font-bold text-blue-300 mb-1'>
                2.{' '}
                {isZh
                  ? '独立 Python 脚本解开备份'
                  : 'Standalone Backup Decryptor'}
              </div>
              <p className='text-slate-300 leading-relaxed'>
                {isZh ? (
                  <>
                    .kbvault 采用标准 PBKDF2-HMAC-SHA256 (60万轮) +
                    AES-256-GCM，
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/scripts/decrypt_kbvault.py'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-300 underline hover:text-blue-200'
                    >
                      公开独立解密脚本 ↗
                    </a>
                    ，即使没有 KeyBox 也能随时解开。
                  </>
                ) : (
                  <>
                    `.kbvault` uses standard PBKDF2-HMAC-SHA256 (600k rounds) +
                    AES-256-GCM with an{' '}
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/scripts/decrypt_kbvault.py'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-300 underline hover:text-blue-200'
                    >
                      open Python decryptor script ↗
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
            <div className='rounded-xl p-4 bg-white/[0.04] border border-white/10'>
              <div className='font-bold text-blue-300 mb-1'>
                3.{' '}
                {isZh
                  ? 'AI Agent 彻底隔离个人凭据'
                  : 'Personal Vault Isolated from AI'}
              </div>
              <p className='text-slate-300 leading-relaxed'>
                {isZh
                  ? '网站密码、Passkey、银行卡对 MCP 完全隐身；开发密钥仅内存注入 + Touch ID 审批 + 输出流实时脱敏。'
                  : 'Logins, Passkeys & bank cards are completely invisible to MCP. Dev keys inject into child memory only after Touch ID.'}
              </p>
            </div>
            <div className='rounded-xl p-4 bg-white/[0.04] border border-white/10'>
              <div className='font-bold text-blue-300 mb-1'>
                4.{' '}
                {isZh ? '通用 CSV 随时无痛迁出' : 'Zero Lock-In Portable CSV'}
              </div>
              <p className='text-slate-300 leading-relaxed'>
                {isZh
                  ? '支持 Chrome、Apple 密码、1Password、Bitwarden 通用 CSV 导入，以及生物识别校验后的标准 CSV 一键导出。'
                  : 'Import or export RFC 4180 CSVs compatible with Chrome, Apple Passwords, 1Password & Bitwarden anytime.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className='max-w-5xl mx-auto px-6 py-12 border-t border-white/10'>
        <h2 className='text-xl font-bold text-center text-white mb-7'>
          {isZh ? '与其他方案对比' : 'How KeyBox Compares'}
        </h2>
        <div className='overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]'>
          <table className='w-full text-left text-xs'>
            <thead className='bg-white/[0.05] text-slate-300'>
              <tr>
                <th className='py-3 px-4 font-semibold'>
                  {isZh ? '核心能力' : 'Capability'}
                </th>
                <th className='py-3 px-4 font-bold text-blue-300'>KeyBox</th>
                <th className='py-3 px-4 font-semibold'>
                  {isZh ? '传统云端密码库' : 'Cloud Managers'}
                </th>
                <th className='py-3 px-4 font-semibold'>
                  {isZh ? '独立 2FA / 系统自带' : 'Standalone 2FA / Built-in'}
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-white/10 text-slate-300'>
              {COMPARE_ROWS.map(row => (
                <tr key={row[1]}>
                  <td className='py-3 px-4 text-slate-100'>
                    {isZh ? row[0] : row[1]}
                  </td>
                  <td className='py-3 px-4 font-bold text-emerald-400'>
                    {row[2]}
                  </td>
                  <td className='py-3 px-4'>{row[3]}</td>
                  <td className='py-3 px-4'>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Transparent Pricing */}
      <section
        id='pricing'
        className='max-w-5xl mx-auto px-6 py-12 border-t border-white/10'
      >
        <h2 className='text-2xl font-bold text-center text-white mb-2'>
          {isZh ? '透明定价 · 绝不锁数据' : 'Fair Pricing · Zero Data Lock-In'}
        </h2>
        <p className='text-center text-xs sm:text-sm text-slate-400 mb-8'>
          {isZh
            ? '所有版本永久免费包含自动填充、Passkeys、2FA 动态码与加密备份导出'
            : 'AutoFill, Passkeys, 2FA TOTP & encrypted backups stay free forever'}
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
          <div className='rounded-2xl p-6 bg-white/[0.04] border border-white/10'>
            <div className='text-xs font-semibold text-slate-400'>
              {isZh ? '免费版' : 'Free Forever'}
            </div>
            <div className='mt-2 text-3xl font-extrabold text-white'>
              {isZh ? '¥0' : '$0'}
            </div>
            <ul className='mt-4 space-y-2 text-xs text-slate-300'>
              <li>
                ✓ {isZh ? '最多 15 条加密条目' : 'Up to 15 encrypted items'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? '系统自动填充 & Passkeys'
                  : 'Native AutoFill & Passkeys'}
              </li>
              <li>
                ✓ {isZh ? '内置 2FA 身份验证器' : 'Built-in 2FA Authenticator'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? '.kbvault 备份 & CSV 导入导出'
                  : '.kbvault backup & CSV transfer'}
              </li>
            </ul>
          </div>

          <div className='rounded-2xl p-6 bg-blue-600/20 border-2 border-blue-400 relative'>
            <span className='absolute -top-3 right-5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500 text-white'>
              {isZh ? '最受欢迎 · 一次买断' : 'BEST VALUE'}
            </span>
            <div className='text-xs font-semibold text-blue-300'>
              {isZh ? 'KeyBox Pro 终身买断' : 'KeyBox Pro Lifetime'}
            </div>
            <div className='mt-2 text-3xl font-extrabold text-white'>
              {isZh ? '¥68' : '$9.99'}
              <span className='text-xs font-normal text-slate-300 ml-1'>
                {isZh ? '一次性' : 'one-time'}
              </span>
            </div>
            <ul className='mt-4 space-y-2 text-xs text-slate-100'>
              <li>
                ✓{' '}
                {isZh
                  ? '无限加密条目与自定义 #标签'
                  : 'Unlimited items & custom #tags'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? 'Mac ↔ iPhone iCloud 端到端同步'
                  : 'Mac ↔ iPhone iCloud E2EE sync'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? '全套安全体检卡主题（无水印）'
                  : 'All Security Shield card themes'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? 'Mac 官网独立离线激活码（与 iOS App Store 分开计费）'
                  : 'Standalone Mac offline license (separate from iOS App Store)'}
              </li>
            </ul>
            <button
              type='button'
              disabled={buying}
              onClick={handleBuyMacLicense}
              className='mt-5 w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-md shadow-blue-600/30 hover:opacity-95 disabled:opacity-60 transition'
              style={{
                background: 'linear-gradient(135deg, #2563EB, #4F46E5)',
              }}
            >
              {buying
                ? isZh
                  ? '正在跳转支付…'
                  : 'Redirecting to checkout…'
                : isZh
                  ? '购买 Mac 终身激活码 · ¥68'
                  : 'Buy Mac Lifetime License · $9.99'}
            </button>
            {buyError && (
              <p className='mt-2 text-[11px] text-amber-300 text-center'>
                {buyError}
              </p>
            )}
          </div>

          <div className='rounded-2xl p-6 bg-white/[0.04] border border-white/10'>
            <div className='text-xs font-semibold text-slate-400'>
              {isZh ? 'KeyBox Pro 年付订阅' : 'KeyBox Pro Yearly'}
            </div>
            <div className='mt-2 text-3xl font-extrabold text-white'>
              {isZh ? '¥28' : '$3.99'}
              <span className='text-xs font-normal text-slate-300 ml-1'>
                {isZh ? '/ 年' : '/ year'}
              </span>
            </div>
            <ul className='mt-4 space-y-2 text-xs text-slate-300'>
              <li>
                ✓ {isZh ? '包含 7 天免费试用' : '7-day free trial included'}
              </li>
              <li>
                ✓ {isZh ? '解锁全部 Pro 权益' : 'All Pro features unlocked'}
              </li>
              <li>
                ✓{' '}
                {isZh ? '随时在 Apple ID 中取消' : 'Cancel anytime in Apple ID'}
              </li>
              <li>
                ✓{' '}
                {isZh
                  ? '取消后既有数据永远完整可读'
                  : 'Existing data stays readable forever'}
              </li>
            </ul>
            <a
              href='https://apps.apple.com/app/id6846464778'
              target='_blank'
              rel='noopener noreferrer'
              className='mt-5 block text-center w-full py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/15 border border-white/15 text-white transition'
            >
              {isZh
                ? '前往 App Store 7 天试用 ↗'
                : 'Start 7-Day Trial on App Store ↗'}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='max-w-5xl mx-auto px-6 py-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400'>
        <span>© {new Date().getFullYear()} KeyBox · Built by Talljack</span>
        <div className='flex items-center gap-5'>
          <Link href='/keybox/support' className='hover:text-white transition'>
            {isZh ? '使用指南与支持' : 'Support & Guide'}
          </Link>
          <Link href='/keybox/privacy' className='hover:text-white transition'>
            {isZh ? '隐私政策' : 'Privacy Policy'}
          </Link>
          <Link href='/keybox/terms' className='hover:text-white transition'>
            {isZh ? '用户协议' : 'Terms of Use'}
          </Link>
        </div>
      </footer>
    </div>
  )
}
