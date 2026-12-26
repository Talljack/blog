'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Download,
  Globe,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6840523622'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6840523622'

const FEATURES = [
  {
    icon: Clock,
    zhTitle: '全自动每日生活时间线',
    enTitle: 'Unified Automatic Timeline',
    zhDesc:
      '无需手动打卡。后台低功耗串联你的屏幕时间、出行轨迹、停留地点、日历日程与相册照片，把每一天自然拼成可回看的时间轴。',
    enDesc:
      'Zero manual check-ins. Quietly weaves Screen Time, location visits, calendar events, and photos into one crisp chronological timeline.',
  },
  {
    icon: MapPin,
    zhTitle: '城市足迹地图与停留归档',
    enTitle: 'City Footprints & Stay History',
    zhDesc:
      '用高颜值地图回放日常通勤与旅途轨迹，自动统计常去地点、停留时长与探索过的城市街区。',
    enDesc:
      'Replay daily commutes and trips on an interactive map, with automatic stay duration stats and visited place summaries.',
  },
  {
    icon: Activity,
    zhTitle: 'Apple 健康数据无缝融合',
    enTitle: 'Apple Health Integration',
    zhDesc:
      '步数、运动锻炼、活动能量与睡眠节律直接融入同一天的时间线与周/月趋势，直观看到生活状态起伏。',
    enDesc:
      'Steps, workouts, active energy, and sleep rhythms sit alongside your daily timeline and weekly/monthly trends.',
  },
  {
    icon: Sparkles,
    zhTitle: '次晨 AI 每日复盘',
    enTitle: 'Next-Morning AI Recap',
    zhDesc:
      '每天清晨用几句克制温暖的文字总结你昨天的节奏亮点与习惯变化，不做空洞鸡汤，只给真正有用的生活洞察。',
    enDesc:
      'Wake up to a calm, concise summary of yesterday’s rhythm, highlights, and shifts—grounded in your actual day.',
  },
  {
    icon: HeartHandshake,
    zhTitle: '双人同行空间（Companion Space）',
    enTitle: 'Private Companion Space',
    zhDesc:
      '通过私有 iCloud 共享给伴侣或家人，按自己的隐私边界选择性分享每日摘要，温暖同步彼此生活节奏。',
    enDesc:
      'Optionally share selected daily highlights with a partner or family member via private iCloud—always on your terms.',
  },
  {
    icon: ShieldCheck,
    zhTitle: '本地隐私优先 & .daymark 自由备份',
    enTitle: 'Local-First & Portable .daymark Backup',
    zhDesc:
      '位置与健康数据严格留在本机与你的私有 iCloud，零第三方服务器存储；支持随时导出完整 .daymark 备份文件。',
    enDesc:
      'Sensitive location and health data stay strictly on-device and in your private iCloud, with full portable .daymark backups anytime.',
  },
]

export default function DayMarkLandingClient() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh')
  const isZh = lang === 'zh'
  const appStoreUrl = isZh ? APP_STORE_URL_CN : APP_STORE_URL_US

  const heroShots = isZh
    ? [
        {
          src: '/daymark/zh-01-timeline.png',
          alt: '日迹 DayMark 自动每日时间线',
        },
        { src: '/daymark/zh-02-footprints.png', alt: '日迹 DayMark 足迹地图' },
        { src: '/daymark/zh-03-stats.png', alt: '日迹 DayMark 统计与洞察' },
      ]
    : [
        { src: '/daymark/en-01-timeline.png', alt: 'DayMark Unified Timeline' },
        { src: '/daymark/en-02-footprints.png', alt: 'DayMark Footprint Map' },
        { src: '/daymark/en-03-stats.png', alt: 'DayMark Stats & Insights' },
      ]

  const secondaryShots = isZh
    ? [
        { src: '/daymark/zh-04-stays.png', alt: '日迹 DayMark 停留地点记录' },
        { src: '/daymark/zh-05-profile.png', alt: '日迹 DayMark 隐私与同步' },
      ]
    : [
        { src: '/daymark/en-04-profile.png', alt: 'DayMark Privacy & Sync' },
        { src: '/daymark/zh-04-stays.png', alt: 'DayMark Stays & Places' },
      ]

  return (
    <div className='min-h-screen bg-[#FAF9F5] text-stone-900 dark:bg-[#0C0D14] dark:text-stone-100'>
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
          className='inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-indigo-500/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'
        >
          <Globe
            aria-hidden='true'
            className='h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400'
          />
          {isZh ? 'English' : '简体中文'}
        </button>
      </div>

      {/* Hero */}
      <section className='mx-auto max-w-6xl px-6 pt-10 pb-16 text-center sm:px-8'>
        <div className='inline-flex items-center gap-2 rounded-full border border-indigo-600/20 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300'>
          <span className='h-2 w-2 rounded-full bg-indigo-500' />
          {isZh
            ? '日迹 DayMark · 自动生活时间线与足迹地图'
            : 'DayMark · Automatic Life Timeline & Footprint Map'}
        </div>

        <h1 className='heading-font mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-5xl sm:leading-[1.12]'>
          {isZh ? (
            <>
              不打卡、不打扰，
              <span className='bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-300 dark:to-violet-300'>
                自动留住每一天的轨迹
              </span>
            </>
          ) : (
            <>
              Remember Every Day,
              <span className='block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-300 dark:to-violet-300'>
                Without Manual Journaling.
              </span>
            </>
          )}
        </h1>

        <p className='mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg'>
          {isZh
            ? '日迹 DayMark 无感串联你的每日足迹路线、停留地点、Apple 健康步数、屏幕时间与次晨 AI 复盘。所有敏感数据仅保存在你的本机与私有 iCloud。'
            : 'DayMark quietly unites your daily routes, stay places, Apple Health activity, Screen Time, and next-morning AI recaps—kept strictly private on your device and iCloud.'}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex min-h-12 items-center gap-2 rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-95 dark:bg-indigo-400 dark:text-stone-950 dark:hover:bg-indigo-300'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>

          <Link
            href='/daymark/support'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-100 dark:hover:bg-white/[0.12]'
          >
            {isZh ? '使用帮助与隐私说明' : 'Support & Privacy'}
          </Link>
        </div>

        {/* 3 Hero Framed Screenshots */}
        <div className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3'>
          {heroShots.map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(30,27,75,0.10)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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

      {/* Core Features */}
      <section className='mx-auto max-w-6xl px-6 py-16 sm:px-8'>
        <div className='text-center'>
          <p className='code-font text-xs font-semibold tracking-[0.16em] text-indigo-600 dark:text-indigo-400'>
            CORE CAPABILITIES
          </p>
          <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
            {isZh
              ? '把碎片日常，织成清晰的个人档案'
              : 'Turn Quiet Days Into a Living Archive'}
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
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/12 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300'>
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

        {/* Secondary 2-Shot Gallery */}
        <div className='mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2'>
          {secondaryShots.map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(30,27,75,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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

      {/* Bottom CTA */}
      <section className='mx-auto max-w-5xl px-6 pb-20 sm:px-8'>
        <div className='rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950 to-stone-950 p-8 text-white shadow-xl sm:p-12'>
          <div className='grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center'>
            <div>
              <p className='code-font text-xs font-semibold tracking-[0.16em] text-indigo-300'>
                PRIVATE BY DESIGN · ZERO TRACKING
              </p>
              <h2 className='heading-font mt-3 text-2xl font-bold sm:text-3xl'>
                {isZh
                  ? '开始记录你的自动生活时间线'
                  : 'Start Your Automatic Life Timeline'}
              </h2>
              <ul className='mt-5 space-y-2.5 text-sm text-indigo-100/90'>
                {(isZh
                  ? [
                      '核心时间线、每日足迹与本地隐私备份免费使用',
                      'DayMark Pro 解锁无限历史回溯、年度洞察、次晨 AI 复盘与双人空间',
                      '支持订阅及一次性买断，绝不向第三方出售或上传位置数据',
                    ]
                  : [
                      'Daily timeline, footprints, and local backups are free to start',
                      'DayMark Pro unlocks unlimited history, yearly insights, AI recaps & Companion Space',
                      'Flexible subscription or Lifetime unlock—zero third-party location tracking',
                    ]
                ).map(line => (
                  <li key={line} className='flex items-start gap-2.5'>
                    <Check
                      aria-hidden='true'
                      className='mt-0.5 h-4 w-4 shrink-0 text-indigo-400'
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='flex flex-col gap-3 md:items-end'>
              <a
                href={appStoreUrl}
                target='_blank'
                rel='noreferrer'
                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-400 px-6 py-3.5 text-sm font-bold text-stone-950 transition-all hover:bg-indigo-300 active:scale-95 md:w-auto'
              >
                <Download aria-hidden='true' className='h-4 w-4' />
                {isZh ? '前往 App Store 下载日迹' : 'Get DayMark on App Store'}
                <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
              </a>
              <div className='flex flex-wrap justify-center gap-4 pt-2 text-xs text-indigo-200/80 md:justify-end'>
                <Link
                  href='/daymark/support'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '使用帮助' : 'Support'}
                </Link>
                <Link
                  href='/daymark/privacy'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '隐私政策' : 'Privacy'}
                </Link>
                <Link
                  href='/daymark/terms'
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
