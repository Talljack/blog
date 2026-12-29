'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLocale } from '@/components/LocaleProvider'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Download,
  Flame,
  Globe,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6785554921'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6785554921'

const SAMPLE_HABITS = [
  {
    id: 'read',
    zh: '每日阅读 20 分钟',
    en: 'Read 20 Minutes',
    streak: 18,
    color: 'bg-rose-500',
    cells: [
      1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1,
    ],
  },
  {
    id: 'run',
    zh: '每周运动 4 次',
    en: 'Work Out 4× / Week',
    streak: 12,
    color: 'bg-amber-500',
    cells: [
      1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0,
      1, 1, 1,
    ],
  },
  {
    id: 'sleep',
    zh: '23:30 前入睡',
    en: 'Sleep Before 11:30 PM',
    streak: 9,
    color: 'bg-emerald-500',
    cells: [
      1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1,
      1, 1, 1,
    ],
  },
]

const FEATURES = [
  {
    icon: LayoutGrid,
    zhTitle: '桌面小组件一键打卡',
    enTitle: 'One-Tap Home Screen Widgets',
    zhDesc:
      '把最重要的 1~3 个习惯放上桌面与锁屏小组件，不用打开 App，点一下就完成今天的打卡。',
    enDesc:
      'Keep your top habits on your Home & Lock Screen—check off today’s progress in one tap without even opening the app.',
  },
  {
    icon: Flame,
    zhTitle: '可视化年度热力图',
    enTitle: 'Visual Year-at-a-Glance Heatmap',
    zhDesc:
      '用清爽克制的色块密度呈现每一次积累，长期节奏一目了然，自然带来正向反馈。',
    enDesc:
      'Clean density grids turn quiet daily effort into a visual rhythm you can feel proud of.',
  },
  {
    icon: CalendarDays,
    zhTitle: '弹性频次与温和容错',
    enTitle: 'Flexible Schedules, Zero Guilt',
    zhDesc:
      '支持每日、每周 N 次或自定义周期，不会因为偶尔忙碌断掉一天就让所有努力清零。',
    enDesc:
      'Supports daily, X-times-per-week, or custom cadences—never punishing you for one busy day.',
  },
  {
    icon: Target,
    zhTitle: '极简专注，拒绝功能堆砌',
    enTitle: 'Calm, Focused Native Craft',
    zhDesc:
      '纯原生 SwiftUI 打造，无社交焦虑、无弹窗推销，打开即刻看到今日待办节奏。',
    enDesc:
      'Pure native SwiftUI with zero social noise or pop-up clutter—open and act in one second.',
  },
  {
    icon: Sparkles,
    zhTitle: '周期复盘与趋势统计',
    enTitle: 'Weekly & Monthly Rhythm Insights',
    zhDesc: '按周、按月回顾完成率与最佳时段，帮你找到真正适合自己的生活节律。',
    enDesc:
      'Review completion rates and consistency trends across weeks and months to tune your personal rhythm.',
  },
  {
    icon: ShieldCheck,
    zhTitle: '本地优先 & iCloud 私有同步',
    enTitle: 'Local-First & Private iCloud',
    zhDesc:
      '无需注册账号，数据保存在本机与你的个人 iCloud，换机无缝恢复，零广告零追踪。',
    enDesc:
      'No account required. Stored locally and synced privately through your own iCloud.',
  },
]

export default function YoujiLandingClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const [checkedIds, setCheckedIds] = useState<Set<string>>(
    () => new Set(['read', 'sleep'])
  )
  const isZh = lang === 'zh'
  const appStoreUrl = isZh ? APP_STORE_URL_CN : APP_STORE_URL_US

  const toggleHabit = (id: string) => {
    setCheckedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className='min-h-screen bg-[#FAF9F5] text-stone-900 dark:bg-[#140D10] dark:text-stone-100'>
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
          className='inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-rose-500/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'
        >
          <Globe
            aria-hidden='true'
            className='h-3.5 w-3.5 text-rose-600 dark:text-rose-400'
          />
          {isZh ? 'English' : '简体中文'}
        </button>
      </div>

      {/* Hero */}
      <section className='mx-auto max-w-6xl px-6 pt-10 pb-16 text-center sm:px-8'>
        <div className='inline-flex items-center gap-2 rounded-full border border-rose-600/20 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300'>
          <span className='h-2 w-2 rounded-full bg-rose-500' />
          {isZh
            ? '有续 · 极简原生习惯与日常节奏追踪'
            : 'Continuo · Calm, Native iOS Habit & Rhythm Tracker'}
        </div>

        <h1 className='heading-font mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-5xl sm:leading-[1.12]'>
          {isZh ? (
            <>
              去掉焦虑感，
              <span className='bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text text-transparent dark:from-rose-300 dark:to-amber-300'>
                让长期坚持变成看得见的节奏
              </span>
            </>
          ) : (
            <>
              Build Lasting Habits,
              <span className='block bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text text-transparent dark:from-rose-300 dark:to-amber-300'>
                One Calm Day at a Time.
              </span>
            </>
          )}
        </h1>

        <p className='mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg'>
          {isZh
            ? '有续是一款安静、克制的原生 iOS 习惯追踪工具：用热力图、弹性周期与桌面小组件记录你的阅读、运动、写作与早睡习惯，不催促、不制造愧疚感。'
            : 'Continuo is a quiet, native iOS habit tracker built around visual heatmaps, flexible weekly cadences, and one-tap Home Screen widgets—with zero ads or streak anxiety.'}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex min-h-12 items-center gap-2 rounded-full bg-rose-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-500 active:scale-95 dark:bg-rose-400 dark:text-stone-950 dark:hover:bg-rose-300'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>
        </div>

        {/* Interactive Habit Rhythm Preview Card */}
        <div className='mx-auto mt-12 max-w-3xl rounded-3xl border border-stone-200/80 bg-white p-6 text-left shadow-[0_18px_50px_rgba(136,19,55,0.08)] dark:border-white/10 dark:bg-white/[0.035] dark:shadow-none sm:p-8'>
          <div className='flex items-center justify-between gap-4'>
            <div>
              <p className='code-font text-[11px] font-semibold tracking-[0.14em] text-rose-600 dark:text-rose-400'>
                {isZh
                  ? '交互体验 · 点击右侧圆圈试试打卡'
                  : 'INTERACTIVE PREVIEW · TAP TO CHECK IN'}
              </p>
              <h2 className='mt-1 text-lg font-bold text-stone-950 dark:text-white'>
                {isZh
                  ? '今日节奏 · 28 天热力图'
                  : 'Today’s Rhythm · 28-Day Heatmap'}
              </h2>
            </div>
            <span className='code-font rounded-full bg-rose-500/12 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300'>
              {checkedIds.size} / {SAMPLE_HABITS.length}
            </span>
          </div>

          <div className='mt-6 space-y-4'>
            {SAMPLE_HABITS.map(habit => {
              const done = checkedIds.has(habit.id)
              return (
                <div
                  key={habit.id}
                  className='rounded-2xl border border-stone-200/80 bg-[#FAF9F5] p-4 dark:border-white/10 dark:bg-white/[0.03]'
                >
                  <div className='flex items-center justify-between gap-3'>
                    <div>
                      <p className='font-semibold text-stone-950 dark:text-white'>
                        {isZh ? habit.zh : habit.en}
                      </p>
                      <p className='mt-0.5 text-xs text-stone-500 dark:text-stone-400'>
                        {isZh
                          ? `连续 ${done ? habit.streak + 1 : habit.streak} 天`
                          : `${done ? habit.streak + 1 : habit.streak}-day rhythm`}
                      </p>
                    </div>
                    <button
                      type='button'
                      onClick={() => toggleHabit(habit.id)}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all active:scale-90 ${
                        done
                          ? `${habit.color} border-transparent text-white shadow-sm`
                          : 'border-stone-300 bg-white text-stone-400 hover:border-rose-400 dark:border-white/20 dark:bg-white/5'
                      }`}
                      aria-label={isZh ? '切换打卡状态' : 'Toggle habit'}
                    >
                      <Check aria-hidden='true' className='h-4 w-4' />
                    </button>
                  </div>

                  <div className='mt-3.5 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 sm:grid-cols-[repeat(28,minmax(0,1fr))]'>
                    {habit.cells.map((filled, idx) => {
                      const active =
                        idx === habit.cells.length - 1 ? done : filled === 1
                      return (
                        <span
                          key={idx}
                          className={`h-3 rounded-[3px] transition-colors ${
                            active
                              ? habit.color
                              : 'bg-stone-200/80 dark:bg-white/10'
                          }`}
                        />
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className='mx-auto max-w-6xl px-6 py-14 sm:px-8'>
        <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {FEATURES.map(feature => {
            const Icon = feature.icon
            return (
              <div
                key={feature.enTitle}
                className='rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
              >
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600/12 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300'>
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
      </section>

      {/* Bottom CTA */}
      <section className='mx-auto max-w-5xl px-6 pb-14 sm:px-8'>
        <div className='flex flex-col items-center justify-between gap-6 rounded-3xl border border-rose-500/20 bg-gradient-to-br from-rose-950 to-stone-950 p-8 text-center text-white shadow-xl sm:flex-row sm:p-10 sm:text-left'>
          <div>
            <p className='code-font text-xs font-semibold tracking-[0.16em] text-rose-300'>
              CONTINUO FOR iOS
            </p>
            <h2 className='heading-font mt-2 text-2xl font-bold'>
              {isZh
                ? '用安静的方式，陪你走更远'
                : 'Quiet Consistency, Built for the Long Run'}
            </h2>
          </div>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex shrink-0 items-center gap-2 rounded-full bg-rose-400 px-6 py-3 text-sm font-bold text-stone-950 transition-all hover:bg-rose-300 active:scale-95'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh ? '前往 App Store 下载有续' : 'Get Continuo on App Store'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>
        </div>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500 dark:text-stone-400'>
          <Link
            href='/youji/support'
            className='transition-colors hover:text-stone-950 dark:hover:text-white'
          >
            {isZh ? '使用支持' : 'Support'}
          </Link>
          <Link
            href='/youji/privacy'
            className='transition-colors hover:text-stone-950 dark:hover:text-white'
          >
            {isZh ? '隐私政策' : 'Privacy Policy'}
          </Link>
          <Link
            href='/youji/terms'
            className='transition-colors hover:text-stone-950 dark:hover:text-white'
          >
            {isZh ? '使用条款' : 'Terms of Use'}
          </Link>
        </div>
      </section>
    </div>
  )
}
