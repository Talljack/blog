'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/LocaleProvider'
import {
  ArrowLeft,
  ArrowUpRight,
  Car,
  Check,
  Download,
  Globe,
  PieChart,
  Receipt,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

const X_RELEASE_URL = 'https://x.com/Talljackcv'

const FEATURES = [
  {
    icon: Zap,
    zhTitle: '敲背 / 操作按钮，2 秒截图秒记',
    enTitle: '2-Second Screenshot Bookkeeping',
    zhDesc:
      '内置已签名 Apple 快捷指令，可绑定操作按钮、轻点背面、辅助触控小白点或控制中心。微信、支付宝、Apple Pay 付款后随手一截，端侧 Apple Vision OCR 秒速入账。',
    enDesc:
      'Built-in signed Apple Shortcut binds to Action Button, Back Tap, AssistiveTouch, or Control Center. Capture any payment screen and log it in 2 seconds with on-device Apple Vision OCR.',
  },
  {
    icon: Sparkles,
    zhTitle: 'AI 小票识别与智能语义归类',
    enTitle: 'AI Receipt OCR & Auto-Categorization',
    zhDesc:
      '拍小票、传截图或语音/文字一句「瑞幸 19.9」，自动提取金额、商户、消费时间、币种与分类，彻底告别翻菜单手动填表。',
    enDesc:
      'Snap a paper receipt, share a screenshot, or type a quick note—Pino extracts amount, merchant, currency, date, and category automatically.',
  },
  {
    icon: Car,
    zhTitle: '毛豆漫行用车账单联动',
    enTitle: 'RoveDrive Tesla Expense Bridge',
    zhDesc:
      '开启联动后，充电、停车、高速过路费、洗车与维保账单会自动打上 #用车 标签，并在本地无缝同步至毛豆漫行，一键算清真实每公里用车成本。',
    enDesc:
      'EV charging, parking, highway tolls, car wash, and maintenance bills auto-tag #Vehicle and sync locally to RoveDrive for true per-mile ownership cost.',
  },
  {
    icon: PieChart,
    zhTitle: '多币种汇率 & 周期预算复盘',
    enTitle: 'Multi-Currency & Budget Insights',
    zhDesc:
      '海淘、旅行或海外 SaaS 订阅自动按汇率折算本位币；配合月度/自定义周期预算预警与趋势图，花到哪了一目了然。',
    enDesc:
      'Automatic multi-currency conversion for travel and SaaS subscriptions, paired with cycle budgets, spending trends, and monthly recaps.',
  },
  {
    icon: Receipt,
    zhTitle: '高颜值消费海报 & 连续记账节奏',
    enTitle: 'Shareable Posters & Streaks',
    zhDesc:
      '把枯燥的流水变成精致的小票风消费海报与月度账单卡，支持一键分享；轻盈的连续记账激励让记账真正坚持下来。',
    enDesc:
      'Turn spending summaries into crisp receipt-style share cards and stay consistent with gentle daily streak milestones.',
  },
  {
    icon: ShieldCheck,
    zhTitle: '零广告、本地隐私与自由迁移',
    enTitle: 'Zero Ads, Private iCloud & Open Export',
    zhDesc:
      'SwiftData 本地优先存储 + Apple 私有 iCloud 同步，绝无开屏广告与理财推销；支持从其他记账软件导入 CSV，也随时免费导出完整 JSON / CSV。',
    enDesc:
      'Local-first SwiftData + private iCloud sync with zero ads or upsell spam. Import CSV ledgers from other apps and export full JSON/CSV backups anytime for free.',
  },
]

const WORKFLOW_STEPS = [
  {
    step: '01',
    zhTitle: '一键安装签名快捷指令',
    enTitle: 'Install Signed Shortcut',
    zhDesc: '在拾票内点击绿色 + → 快捷指令，1 秒添加到 iPhone。',
    enDesc:
      'Tap the green + button → Shortcuts in Pino to add the signed Shortcut.',
  },
  {
    step: '02',
    zhTitle: '绑定最顺手的触发手势',
    enTitle: 'Bind Your Favorite Trigger',
    zhDesc: '支持操作按钮、轻点背面、厚壳推荐辅助触控小白点或控制中心。',
    enDesc:
      'Bind to Action Button, Back Tap, AssistiveTouch, Control Center, or Apple Pay automation.',
  },
  {
    step: '03',
    zhTitle: '付款后轻按，自动识图入账',
    enTitle: 'Tap After Payment, Done',
    zhDesc: '无需切回 App，自动识别金额/商户/分类并弹出轻量确认通知。',
    enDesc:
      'No app switching—OCR parses merchant, amount, and category and logs it silently.',
  },
]

export default function PinoLandingClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const isZh = lang === 'zh'
  const imgPrefix = isZh ? '/pino/zh' : '/pino/en'

  return (
    <div className='min-h-screen bg-[#FAF9F5] text-stone-900 dark:bg-[#0D1210] dark:text-stone-100'>
      {/* Top Bar */}
      <div className='mx-auto flex max-w-6xl items-center justify-between px-6 pt-4 pb-2 sm:px-8'>
        <Link
          href='/tools'
          className='inline-flex items-center gap-1.5 text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'
        >
          <ArrowLeft aria-hidden='true' className='h-4 w-4' />
          {isZh ? '返回全部应用与工具' : 'All Apps & Tools'}
        </Link>

        <button
          type='button'
          onClick={() => setLang(isZh ? 'en' : 'zh')}
          className='inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-emerald-500/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'
        >
          <Globe
            aria-hidden='true'
            className='h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400'
          />
          {isZh ? 'English' : '简体中文'}
        </button>
      </div>

      {/* Hero Section */}
      <section className='mx-auto max-w-6xl px-6 pt-10 pb-16 text-center sm:px-8'>
        <div className='inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300'>
          <span className='h-2 w-2 rounded-full bg-emerald-500' />
          {isZh
            ? '拾票 · 原生 iOS 极简轻记账（iPhone & iPad）'
            : 'Pino · Native iOS Receipt & Screenshot Bookkeeping'}
        </div>

        <h1 className='heading-font mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-5xl sm:leading-[1.12]'>
          {isZh ? (
            <>
              付款后截个屏，
              <span className='bg-gradient-to-r from-emerald-700 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-300'>
                2 秒自动记完账
              </span>
            </>
          ) : (
            <>
              Screenshot Any Payment.
              <span className='block bg-gradient-to-r from-emerald-700 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-300'>
                Logged in 2 Seconds.
              </span>
            </>
          )}
        </h1>

        <p className='mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg'>
          {isZh
            ? '专为讨厌繁琐手动记账的人设计：敲背或按操作按钮自动识别支付截图与纸质小票，支持多币种汇率、周期预算、专属消费海报、iCloud 私有同步，并与毛豆漫行联动自动归档用车账单。'
            : 'Built for people who hate tedious expense entry: bind Back Tap or Action Button to parse payment screenshots & paper receipts with on-device Vision OCR, multi-currency budgets, shareable receipt posters, and private iCloud sync.'}
        </p>

        {/* Primary CTAs */}
        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <span
            aria-disabled='true'
            className='inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-700/90 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 dark:bg-emerald-400/90 dark:text-stone-950 cursor-default'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh
              ? 'App Store 审核中 · 即将上架'
              : 'App Store Review · Coming Soon'}
          </span>

          <a
            href={X_RELEASE_URL}
            target='_blank'
            rel='noreferrer'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-950'
          >
            {isZh ? '关注上架动态 (X)' : 'Follow Launch on X'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>

          <Link
            href='/pino/support'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-100 dark:hover:bg-white/[0.12]'
          >
            {isZh ? '快捷记账配置指南' : 'Shortcuts Setup Guide'}
          </Link>
        </div>

        <p className='mt-4 text-xs text-stone-500 dark:text-stone-400'>
          {isZh
            ? 'iOS 18+ 原生 Swift 6 · 零广告 · 支持 iPhone / iPad 自适应布局'
            : 'Native Swift 6 for iOS 18+ · Zero Ads · Universal iPhone & iPad'}
        </p>

        {/* Top 3 Framed App Store Screenshots */}
        <div className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3'>
          {[
            {
              src: `${imgPrefix}/01-home.png`,
              alt: isZh ? '拾票首页与极简账单流' : 'Pino Home & Clean Ledger',
            },
            {
              src: `${imgPrefix}/02-shortcuts.png`,
              alt: isZh
                ? '快捷指令截图秒记与端侧 OCR'
                : 'Shortcuts Screenshot Auto Bookkeeping',
            },
            {
              src: `${imgPrefix}/03-rove-sync.png`,
              alt: isZh
                ? '毛豆漫行用车账单自动联动'
                : 'RoveDrive Vehicle Expense Sync',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(16,42,33,0.10)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1290}
                height={2796}
                className='h-auto w-full object-cover'
                priority
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Workflow Strip */}
      <section className='border-y border-stone-200/80 bg-white/80 py-16 dark:border-white/10 dark:bg-white/[0.02]'>
        <div className='mx-auto max-w-6xl px-6 sm:px-8'>
          <div className='text-center'>
            <p className='code-font text-xs font-semibold tracking-[0.16em] text-emerald-700 dark:text-emerald-400'>
              ZERO-FRICTION WORKFLOW
            </p>
            <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
              {isZh
                ? '3 步开启「付款即记账」'
                : '3 Steps to Effortless Bookkeeping'}
            </h2>
          </div>

          <div className='mt-10 grid gap-5 md:grid-cols-3'>
            {WORKFLOW_STEPS.map(item => (
              <div
                key={item.step}
                className='rounded-2xl border border-stone-200/80 bg-[#FAF9F5] p-6 dark:border-white/10 dark:bg-white/[0.03]'
              >
                <span className='code-font inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/15 text-xs font-bold text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300'>
                  {item.step}
                </span>
                <h3 className='mt-4 text-lg font-semibold text-stone-950 dark:text-white'>
                  {isZh ? item.zhTitle : item.enTitle}
                </h3>
                <p className='mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300'>
                  {isZh ? item.zhDesc : item.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Features */}
      <section className='mx-auto max-w-6xl px-6 py-16 sm:px-8'>
        <div className='text-center'>
          <p className='code-font text-xs font-semibold tracking-[0.16em] text-emerald-700 dark:text-emerald-400'>
            CORE CAPABILITIES
          </p>
          <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
            {isZh
              ? '克制设计，但不妥协专业能力'
              : 'Minimalist Outside, Powerful Inside'}
          </h2>
        </div>

        <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {FEATURES.map(feature => {
            const Icon = feature.icon
            return (
              <div
                key={feature.enTitle}
                className='rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
              >
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'>
                  <Icon aria-hidden='true' className='h-5 w-5' />
                </span>
                <h3 className='mt-4 text-lg font-semibold text-stone-950 dark:text-white'>
                  {isZh ? feature.zhTitle : feature.enTitle}
                </h3>
                <p className='mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300'>
                  {isZh ? feature.zhDesc : feature.enDesc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Second 3-Screenshot Showcase */}
        <div className='mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3'>
          {[
            {
              src: `${imgPrefix}/04-stats.png`,
              alt: isZh
                ? '多币种预算与收支统计'
                : 'Multi-Currency Budgets & Analytics',
            },
            {
              src: `${imgPrefix}/05-posters.png`,
              alt: isZh
                ? '小票风消费海报导出'
                : 'Receipt-Style Spending Posters',
            },
            {
              src: `${imgPrefix}/08-privacy.png`,
              alt: isZh
                ? '本地隐私与自由导出迁移'
                : 'Local Privacy & Free CSV/JSON Export',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(16,42,33,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1290}
                height={2796}
                sizes='(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw'
                className='h-auto w-full object-cover'
              />
            </div>
          ))}
        </div>
      </section>

      {/* Free vs Pro & Final CTA */}
      <section className='mx-auto max-w-5xl px-6 pb-20 sm:px-8'>
        <div className='rounded-3xl border border-emerald-700/15 bg-gradient-to-br from-emerald-900 to-stone-950 p-8 text-white shadow-xl sm:p-12'>
          <div className='grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center'>
            <div>
              <p className='code-font text-xs font-semibold tracking-[0.16em] text-emerald-300'>
                FREE FOREVER CORE · OPTIONAL PRO
              </p>
              <h2 className='heading-font mt-3 text-2xl font-bold sm:text-3xl'>
                {isZh
                  ? '现在就开始无痛记账'
                  : 'Start Effortless Bookkeeping Today'}
              </h2>
              <ul className='mt-5 space-y-2.5 text-sm text-emerald-50/90'>
                {(isZh
                  ? [
                      '基础记账、周期预算、JSON/CSV 完整导入导出永久免费',
                      'Pino Pro 解锁无限 AI 小票/截图识别、多币种汇率与消费海报',
                      '支持月付、年付及一次性终身买断，无广告、不锁老数据',
                    ]
                  : [
                      'Core bookkeeping, cycle budgets, and full JSON/CSV export are free forever',
                      'Pino Pro unlocks unlimited AI receipt/screenshot OCR, multi-currency & posters',
                      'Monthly, yearly, or one-time Lifetime unlock—zero ads, zero data lock-in',
                    ]
                ).map(line => (
                  <li key={line} className='flex items-start gap-2.5'>
                    <Check
                      aria-hidden='true'
                      className='mt-0.5 h-4 w-4 shrink-0 text-emerald-400'
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='flex flex-col gap-3 md:items-end'>
              <a
                href={X_RELEASE_URL}
                target='_blank'
                rel='noreferrer'
                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-stone-950 transition-all hover:bg-emerald-300 active:scale-95 md:w-auto'
              >
                <Download aria-hidden='true' className='h-4 w-4' />
                {isZh
                  ? 'App Store 审核中 · 关注上架动态'
                  : 'In Review · Follow Launch on X'}
                <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
              </a>
              <div className='flex flex-wrap justify-center gap-4 pt-2 text-xs text-emerald-200/80 md:justify-end'>
                <Link
                  href='/pino/support'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '使用帮助' : 'Support'}
                </Link>
                <Link
                  href='/pino/privacy'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '隐私政策' : 'Privacy'}
                </Link>
                <Link
                  href='/pino/terms'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '服务条款' : 'Terms'}
                </Link>
                <Link
                  href='/apps'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '全部应用' : 'All Apps'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
