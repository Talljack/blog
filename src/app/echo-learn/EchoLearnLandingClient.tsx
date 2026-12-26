'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
  Check,
  Download,
  Globe,
  Headphones,
  Keyboard,
  Repeat,
  TrendingUp,
} from 'lucide-react'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6840533594'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6840533594'

const FEATURES = [
  {
    icon: Headphones,
    zhTitle: '逐句精听与盲听循环',
    enTitle: 'Sentence-by-Sentence Listening',
    zhDesc:
      '一键单句循环、自由变速与盲听/双语字幕切换，把听不清的连读、吞音和弱读逐句啃透。',
    enDesc:
      'Loop individual sentences, adjust playback speed, and toggle blind listening vs. bilingual subtitles to master fast native speech.',
  },
  {
    icon: AudioWaveform,
    zhTitle: '沉浸式影子跟读训练',
    enTitle: 'Immersive Shadowing Practice',
    zhDesc:
      '紧跟原声节奏开口跟读并对比录音波形，帮你真正建立英文语感、重音与口腔肌肉记忆。',
    enDesc:
      'Shadow native speakers in real time and compare your pacing and stress patterns to build lasting speaking fluency.',
  },
  {
    icon: Keyboard,
    zhTitle: '句内听写填空（Inline Dictation）',
    enTitle: 'Inline Dictation Mode',
    zhDesc:
      '直接在句子里听写关键词汇，即时标出拼写与听力盲区，把「好像听懂了」变成「真正听清每一个词」。',
    enDesc:
      'Fill in key words directly inline while listening to expose real listening gaps and sharpen spelling accuracy.',
  },
  {
    icon: BookOpen,
    zhTitle: '语境查词与生词复习中心',
    enTitle: 'Contextual Vocab Hub',
    zhDesc:
      '点词即看当前句子的地道语境释义与例句，一键收入生词库，按遗忘曲线科学安排间隔复习。',
    enDesc:
      'Tap any word for instant in-context definitions and save it to your personal Vocab Hub with spaced-repetition scheduling.',
  },
  {
    icon: Repeat,
    zhTitle: '离线音频缓存 & 通勤随身练',
    enTitle: 'Offline Audio & Commute Ready',
    zhDesc:
      '原生音频播放引擎支持锁屏控播与离线缓存，地铁通勤、散步或睡前 10 分钟随时磨耳朵。',
    enDesc:
      'Native playback with lock-screen controls and offline audio caching—turn any 10-minute commute into focused practice.',
  },
  {
    icon: TrendingUp,
    zhTitle: '成长轨迹与 iCloud 跨设备同步',
    enTitle: 'Progress Insights & iCloud Sync',
    zhDesc:
      '清晰记录每日精听时长、累计掌握词汇与连续学习天数，数据通过私有 iCloud 安全同步。',
    enDesc:
      'Track daily listening minutes, mastered vocabulary, and learning streaks—synced privately across your Apple devices.',
  },
]

export default function EchoLearnLandingClient() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh')
  const isZh = lang === 'zh'
  const appStoreUrl = isZh ? APP_STORE_URL_CN : APP_STORE_URL_US
  const imgPrefix = isZh ? '/echo-learn/zh' : '/echo-learn/en'

  return (
    <div className='min-h-screen bg-[#FAF9F5] text-stone-900 dark:bg-[#130E0B] dark:text-stone-100'>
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
          className='inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-orange-500/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'
        >
          <Globe
            aria-hidden='true'
            className='h-3.5 w-3.5 text-orange-600 dark:text-orange-400'
          />
          {isZh ? 'English' : '简体中文'}
        </button>
      </div>

      {/* Hero */}
      <section className='mx-auto max-w-6xl px-6 pt-10 pb-16 text-center sm:px-8'>
        <div className='inline-flex items-center gap-2 rounded-full border border-orange-600/20 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-800 dark:border-orange-400/20 dark:bg-orange-400/10 dark:text-orange-300'>
          <span className='h-2 w-2 rounded-full bg-orange-500' />
          {isZh
            ? '回声英语 EchoWeave · 沉浸式英语精听与影子跟读'
            : 'EchoWeave · Native iOS Shadowing & Listening Trainer'}
        </div>

        <h1 className='heading-font mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-5xl sm:leading-[1.12]'>
          {isZh ? (
            <>
              听清每一句连读，
              <span className='bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent dark:from-orange-300 dark:to-amber-300'>
                练出自然地道口语
              </span>
            </>
          ) : (
            <>
              Catch Every Syllable.
              <span className='block bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent dark:from-orange-300 dark:to-amber-300'>
                Speak With Natural Rhythm.
              </span>
            </>
          )}
        </h1>

        <p className='mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg'>
          {isZh
            ? '回声英语专为想真正突破听力和口语瓶颈的学习者打造：把逐句精听、盲听听写、影子跟读与语境生词复习融为一体，清爽无广告，每天 10 分钟可见进步。'
            : 'EchoWeave blends sentence looping, inline dictation, real-time shadowing, and contextual spaced-repetition vocabulary into one distraction-free native iOS app.'}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex min-h-12 items-center gap-2 rounded-full bg-orange-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-all hover:bg-orange-500 active:scale-95 dark:bg-orange-400 dark:text-stone-950 dark:hover:bg-orange-300'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>

          <Link
            href='/echo-learn/support'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-100 dark:hover:bg-white/[0.12]'
          >
            {isZh ? '使用帮助' : 'Support'}
          </Link>
        </div>

        {/* Top 3 Framed Screenshots */}
        <div className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3'>
          {[
            {
              src: `${imgPrefix}/01.png`,
              alt: isZh ? '回声英语精听主页' : 'EchoWeave Listening Hub',
            },
            {
              src: `${imgPrefix}/02.png`,
              alt: isZh ? '句内听写与跟读训练' : 'Inline Dictation & Shadowing',
            },
            {
              src: `${imgPrefix}/03.png`,
              alt: isZh ? '生词本与语境复习' : 'Vocab Hub & Context Review',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(124,45,18,0.10)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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
          <p className='code-font text-xs font-semibold tracking-[0.16em] text-orange-600 dark:text-orange-400'>
            LEARNING LOOP
          </p>
          <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
            {isZh
              ? '精听 → 听写 → 跟读 → 复习，完整闭环'
              : 'Listen → Dictate → Shadow → Review'}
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
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600/12 text-orange-600 dark:bg-orange-400/15 dark:text-orange-300'>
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

        {/* Remaining 2 Screenshots */}
        <div className='mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2'>
          {[
            {
              src: `${imgPrefix}/04.png`,
              alt: isZh ? '回声英语深度练习' : 'Deep Practice Mode',
            },
            {
              src: `${imgPrefix}/05.png`,
              alt: isZh ? '学习成长数据与同步' : 'Growth Stats & Sync',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(124,45,18,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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
        <div className='rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-950 to-stone-950 p-8 text-white shadow-xl sm:p-12'>
          <div className='grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center'>
            <div>
              <p className='code-font text-xs font-semibold tracking-[0.16em] text-orange-300'>
                10 MINUTES A DAY · REAL FLUENCY
              </p>
              <h2 className='heading-font mt-3 text-2xl font-bold sm:text-3xl'>
                {isZh
                  ? '今天就开始第一段影子跟读'
                  : 'Start Your First Shadowing Session Today'}
              </h2>
              <ul className='mt-5 space-y-2.5 text-sm text-orange-50/90'>
                {(isZh
                  ? [
                      '免费体验精选精听与影子跟读课程，零开屏广告',
                      'Pro 解锁全部语料库、无限生词本复习与 AI 口语发音反馈',
                      '支持 iPhone 与 iPad，iCloud 自动同步学习进度',
                    ]
                  : [
                      'Try curated listening & shadowing lessons for free with zero ads',
                      'Pro unlocks the full library, unlimited vocab review & AI feedback',
                      'Universal iPhone & iPad app with private iCloud progress sync',
                    ]
                ).map(line => (
                  <li key={line} className='flex items-start gap-2.5'>
                    <Check
                      aria-hidden='true'
                      className='mt-0.5 h-4 w-4 shrink-0 text-orange-400'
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
                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-400 px-6 py-3.5 text-sm font-bold text-stone-950 transition-all hover:bg-orange-300 active:scale-95 md:w-auto'
              >
                <Download aria-hidden='true' className='h-4 w-4' />
                {isZh
                  ? '前往 App Store 下载回声英语'
                  : 'Get EchoWeave on App Store'}
                <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
              </a>
              <div className='flex flex-wrap justify-center gap-4 pt-2 text-xs text-orange-200/80 md:justify-end'>
                <Link
                  href='/echo-learn/support'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '使用帮助' : 'Support'}
                </Link>
                <Link
                  href='/echo-learn/privacy'
                  className='underline underline-offset-4 hover:text-white'
                >
                  {isZh ? '隐私政策' : 'Privacy'}
                </Link>
                <Link
                  href='/echo-learn/terms'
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
