'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/LocaleProvider'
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
  Languages,
  Mic,
  Radio,
  Repeat,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6840533594'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6840533594'

const KEY_STATS = [
  {
    value: '51.4 万',
    enValue: '514k',
    zhLabel: '离线词典词条',
    enLabel: 'Offline Dictionary Entries',
  },
  {
    value: '60 套',
    enValue: '60',
    zhLabel: '分级真实情景实战',
    enLabel: 'Real-World Scenarios',
  },
  {
    value: '1,851 句',
    enValue: '1,851',
    zhLabel: '盲打拼写句库',
    enLabel: 'Typing Practice Sentences',
  },
  {
    value: '6 位',
    enValue: '6 HD',
    zhLabel: 'AI 陪练与神经音色',
    enLabel: 'AI Partners & Neural Voices',
  },
  {
    value: '4 端',
    enValue: '4 Devices',
    zhLabel: 'iPhone · iPad · Mac · Watch',
    enLabel: 'iPhone · iPad · Mac · Watch',
  },
]

const WHATS_NEW_V15 = [
  {
    tagZh: 'AI 口语',
    tagEn: 'AI Speaking',
    zhTitle: '6 位真人感陪练 + 全屏免提 Auto-VAD',
    enTitle: '6 AI Partners + Hands-Free Auto-VAD',
    zhDesc:
      '不同角色自动匹配专属美英 Neural HD 音色，对话时带实时目标表达任务条、逐词纠错复述（Recast Drill）与断点续聊。',
    enDesc:
      'Each partner pairs with a matched US/UK HD neural voice, live target phrase missions, word-by-word recast drills, and session resume.',
  },
  {
    tagZh: '离线词典',
    tagEn: 'Dictionary',
    zhTitle: '51.4 万词离线快查 + 多风格双语长句翻译',
    enTitle: '514k Offline Lookup + Multi-Style Translation',
    zhDesc:
      '零网络延迟查词，原义优先排列中文释义；长难句支持地道 / 正式 / 口语多风格 AI 翻译并自动缓存。',
    enDesc:
      'Instant offline dictionary lookup with primary-sense Chinese ranking, plus cached multi-style AI sentence translation.',
  },
  {
    tagZh: '播客与句库',
    tagEn: 'Podcasts & Typing',
    zhTitle: 'Apple Podcasts 实时搜索 + 14 套免费盲打词包',
    enTitle: 'Live Apple Podcasts Search + 14 Free Typing Packs',
    zhDesc:
      '应用内直接搜索 Apple Podcasts 热门榜并一键订阅；句子盲打扩充至 1,000+ 主题句，14 套高频主题开箱免费练。',
    enDesc:
      'Search Apple Podcasts and live top charts inline; typing drills expanded past 1,000 topic sentences with 14 free starter packs.',
  },
  {
    tagZh: '跨端通勤',
    tagEn: 'Commute & Watch',
    zhTitle: 'Apple Watch 离线伴侣 + 通勤迷你播放器',
    enTitle: 'Apple Watch Companion + Commute Mini-Player',
    zhDesc:
      '手表端独立离线听课并随歌词自动滚动，学习时长自动回传手机；iPhone 新增全局通勤迷你播控，Mac/iPad 支持宽屏侧栏与快捷键。',
    enDesc:
      'Listen offline on Apple Watch with auto-scrolling captions and synced study credit, plus a global commute mini-player and Mac/iPad shortcuts.',
  },
]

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
      '直接在句子里听写关键词汇，即时标出拼写与听力盲区，把「好像听懂了」变成「真正听清每一个词」；另含 1,851 句盲打词库。',
    enDesc:
      'Fill in key words directly inline while listening to expose real listening gaps and sharpen spelling accuracy, backed by 1,851 typing sentences.',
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
      '原生音频播放引擎支持锁屏控播、通勤迷你播放器与离线缓存，地铁通勤、散步或睡前 10 分钟随时磨耳朵。',
    enDesc:
      'Native playback with lock-screen controls, commute mini-player, and offline caching—turn any 10-minute commute into focused practice.',
  },
  {
    icon: TrendingUp,
    zhTitle: '成长轨迹与 iCloud 跨设备同步',
    enTitle: 'Progress Insights & iCloud Sync',
    zhDesc:
      '清晰记录每日精听时长、累计掌握词汇与连续学习天数，数据通过私有 iCloud 在 iPhone、iPad、Mac 与 Apple Watch 安全同步。',
    enDesc:
      'Track daily listening minutes, mastered vocabulary, and learning streaks—synced privately across iPhone, iPad, Mac, and Apple Watch.',
  },
  {
    icon: Mic,
    badgeZh: 'v1.5 新增',
    badgeEn: 'New in v1.5',
    zhTitle: 'AI 口语教练（FreeTalk）',
    enTitle: 'AI Speaking Coach (FreeTalk)',
    zhDesc:
      '6 位真人感陪练角色自动匹配美英 Neural HD 音色，支持全屏免提 Auto-VAD 对话、目标表达任务与逐词复述纠错。',
    enDesc:
      '6 persona partners with matched studio US/UK neural voices, hands-free Auto-VAD, target phrase missions, and word-by-word recast drills.',
  },
  {
    icon: Languages,
    badgeZh: 'v1.5 新增',
    badgeEn: 'New in v1.5',
    zhTitle: '51.4 万离线词典 & 双语长句翻译',
    enTitle: '514k Offline Dictionary & Translation',
    zhDesc:
      '欧路式快查覆盖 51.4 万离线词条，原义优先排布中文释义；长句提供多风格 AI 双语对照翻译并自动缓存。',
    enDesc:
      'Instant lookup across 514k offline entries with primary-sense Chinese ranking, plus cached multi-style AI sentence translation.',
  },
  {
    icon: Radio,
    badgeZh: 'v1.5 新增',
    badgeEn: 'New in v1.5',
    zhTitle: 'Apple Podcasts 发现 & Watch 伴侣',
    enTitle: 'Apple Podcasts & Watch Companion',
    zhDesc:
      '内置 39 档精选英文播客与 Apple Podcasts 实时搜索、OPML 迁移；Apple Watch 支持独立离线听课、歌词滚动与时长回传。',
    enDesc:
      '39 curated shows, live Apple Podcasts search, OPML import, plus standalone Apple Watch offline listening with auto-scrolling captions.',
  },
]

const FREE_VS_PRO_ROWS = [
  {
    zhName: '51.4 万离线词典 & 语境查词',
    enName: '514k Offline Dictionary & Lookup',
    freeZh: '全量免费',
    freeEn: '100% Free',
    proZh: '全量免费',
    proEn: '100% Free',
  },
  {
    zhName: '四技能情景实战课',
    enName: '4-Skill Real-World Scenarios',
    freeZh: '21 套全阶段入门与代表课',
    freeEn: '21 Starter Scenarios (Stages 1–4)',
    proZh: '全解锁 60 套进阶与思辨课',
    proEn: 'All 60 Graded Scenarios',
  },
  {
    zhName: '句子盲打词库',
    enName: 'Sentence Typing Packs',
    freeZh: '14 套主题 + 21 套情景免费',
    freeEn: '14 Topic + 21 Scene Packs',
    proZh: '全解锁 1,851 句与进阶词包',
    proEn: 'All 1,851 Sentences',
  },
  {
    zhName: 'AI 自由口语对练（FreeTalk）',
    enName: 'AI Speaking Coach (FreeTalk)',
    freeZh: '每月 15 轮 + 2 份复盘报告',
    freeEn: '15 Turns + 2 Reports / mo',
    proZh: '不限次畅聊、模考与完整复盘',
    proEn: 'Unlimited Voice & Reports',
  },
  {
    zhName: '播音级美英 Neural HD 音色',
    enName: 'Studio US & UK Neural Voices',
    freeZh: '1 套美音 + 1 套英音（全 6 套可试听）',
    freeEn: '1 US + 1 UK (Preview all 6)',
    proZh: '全 6 套主播音色 + 离线缓存',
    proEn: 'All 6 Voices + Offline Cache',
  },
  {
    zhName: '每日深度精听 & 播客订阅',
    enName: 'Daily Deep Listening & Podcasts',
    freeZh: '今日上新 + 5 篇代表作 · 限 6 个播客',
    freeEn: 'Today + 5 Picks · 6 Podcast Feeds',
    proZh: '往期全库 · 无限订阅 + OPML + 推送',
    proEn: 'Full Archive · Unlimited + OPML',
  },
  {
    zhName: '素材导入 & 数据导出',
    enName: 'Media Imports & Exports',
    freeZh: '最多 10 份导入 · JSON / CSV / TXT',
    freeEn: 'Up to 10 Imports · JSON / CSV',
    proZh: '无限导入 · Anki (.tsv) / Notion (.md)',
    proEn: 'Unlimited · Anki & Notion Exports',
  },
]

export default function EchoLearnLandingClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const isZh = lang === 'zh'
  const appStoreUrl = isZh ? APP_STORE_URL_CN : APP_STORE_URL_US
  const imgPrefix = isZh ? '/echo-learn/zh' : '/echo-learn/en'

  return (
    <div className='min-h-screen bg-[#FAF9F5] text-stone-900 dark:bg-[#0E1014] dark:text-stone-100'>
      {/* Top Bar */}
      <div className='mx-auto flex max-w-6xl items-center justify-between px-6 pt-4 pb-2 sm:px-8'>
        <Link
          href='/apps'
          className='inline-flex items-center gap-1.5 text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'
        >
          <ArrowLeft aria-hidden='true' className='h-4 w-4' />
          {isZh ? '返回全部应用' : 'All Apps'}
        </Link>

        <button
          type='button'
          onClick={() => setLang(isZh ? 'en' : 'zh')}
          className='inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-blue-600/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200'
        >
          <Globe
            aria-hidden='true'
            className='h-3.5 w-3.5 text-blue-700 dark:text-blue-400'
          />
          {isZh ? 'English' : '简体中文'}
        </button>
      </div>

      {/* Hero */}
      <section className='mx-auto max-w-6xl px-6 pt-10 pb-14 text-center sm:px-8'>
        <div className='inline-flex items-center gap-2 rounded-full border border-blue-700/20 bg-blue-600/10 px-3.5 py-1 text-xs font-semibold text-blue-800 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300'>
          <span className='h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400' />
          {isZh
            ? '回声英语 v1.5 · iPhone / iPad / Mac / Apple Watch'
            : 'EchoWeave v1.5 · iPhone / iPad / Mac / Apple Watch'}
        </div>

        <h1 className='heading-font mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-5xl sm:leading-[1.12]'>
          {isZh ? (
            <>
              听清每一句连读，
              <span className='bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent dark:from-blue-300 dark:to-sky-300'>
                开口就有地道语感
              </span>
            </>
          ) : (
            <>
              Catch Every Connected Syllable.
              <span className='block bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent dark:from-blue-300 dark:to-sky-300'>
                Speak With Real Confidence.
              </span>
            </>
          )}
        </h1>

        <p className='mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg'>
          {isZh
            ? '把逐句精听、句内盲听填空、6 位 HD 音色 AI 免提口语陪练、51.4 万离线词典与 Apple Podcasts 播客放进同一款 Apple 原生应用。清爽无广告，每天 10–15 分钟把英语真正用起来。'
            : 'Sentence-by-sentence listening, inline dictation, 6 HD-voice AI speaking partners, a 514k offline dictionary, and Apple Podcasts discovery—in one distraction-free native Apple app.'}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all hover:bg-blue-600 active:scale-95 dark:bg-blue-500 dark:text-white dark:hover:bg-blue-400'
          >
            <Download aria-hidden='true' className='h-4 w-4' />
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </a>

          <a
            href='#pricing'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-100 dark:hover:bg-white/[0.12]'
          >
            {isZh ? '免费 vs Pro 权益' : 'Free vs. Pro'}
          </a>

          <Link
            href='/echo-learn/support'
            className='inline-flex min-h-12 items-center gap-1.5 rounded-full border border-stone-300/80 bg-transparent px-5 py-3 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 dark:border-white/10 dark:text-stone-300 dark:hover:text-white'
          >
            {isZh ? '使用帮助' : 'Support'}
          </Link>
        </div>

        {/* Key Metrics Strip */}
        <div className='mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-5'>
          {KEY_STATS.map(stat => (
            <div
              key={stat.enLabel}
              className='rounded-2xl border border-stone-200/90 bg-white/90 px-4 py-3.5 text-center shadow-sm last:col-span-2 sm:last:col-span-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
            >
              <div className='heading-font text-xl font-bold tracking-tight text-blue-700 dark:text-blue-300 sm:text-2xl'>
                {isZh ? stat.value : stat.enValue}
              </div>
              <div className='mt-1 text-xs text-stone-600 dark:text-stone-400'>
                {isZh ? stat.zhLabel : stat.enLabel}
              </div>
            </div>
          ))}
        </div>

        {/* Top 3 Framed Screenshots */}
        <div className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3'>
          {[
            {
              src: `${imgPrefix}/01.png`,
              alt: isZh
                ? '回声英语一材四练主界面'
                : 'EchoWeave 4-Skill Listening Hub',
            },
            {
              src: `${imgPrefix}/02.png`,
              alt: isZh
                ? '60 套情景实战与 AI 对话演练'
                : '60 Real-World Scenarios & AI Practice',
            },
            {
              src: `${imgPrefix}/03.png`,
              alt: isZh
                ? '多维背单词与遗忘曲线复习'
                : 'Multi-Mode Vocab & Spaced Repetition',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(29,78,216,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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

      {/* What's New in v1.5 */}
      <section className='mx-auto max-w-6xl px-6 py-12 sm:px-8'>
        <div className='rounded-3xl border border-blue-700/15 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-6 sm:p-10 dark:border-blue-400/15 dark:from-blue-950/30 dark:via-white/[0.02] dark:to-indigo-950/20'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div>
              <p className='code-font inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-300'>
                <Sparkles aria-hidden='true' className='h-3.5 w-3.5' />
                WHAT&apos;S NEW IN v1.5
              </p>
              <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
                {isZh
                  ? 'v1.5 重点更新：开口、查词与跨端一次到位'
                  : 'v1.5 Highlights: Speaking, Offline Dictionary & Multi-Device'}
              </h2>
            </div>
            <span className='rounded-full border border-blue-700/20 bg-white px-3.5 py-1 text-xs font-semibold text-blue-800 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-200'>
              v1.5.0 · iOS 26 / watchOS 10+
            </span>
          </div>

          <div className='mt-7 grid gap-4 sm:grid-cols-2'>
            {WHATS_NEW_V15.map(item => (
              <div
                key={item.enTitle}
                className='rounded-2xl border border-stone-200/80 bg-white/95 p-5 dark:border-white/10 dark:bg-white/[0.04]'
              >
                <span className='inline-block rounded-full bg-blue-600/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300'>
                  {isZh ? item.tagZh : item.tagEn}
                </span>
                <h3 className='mt-2.5 text-base font-semibold text-stone-950 dark:text-white'>
                  {isZh ? item.zhTitle : item.enTitle}
                </h3>
                <p className='mt-1.5 text-sm leading-6 text-stone-600 dark:text-stone-300'>
                  {isZh ? item.zhDesc : item.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className='mx-auto max-w-6xl px-6 py-14 sm:px-8'>
        <div className='text-center'>
          <p className='code-font text-xs font-semibold tracking-[0.16em] text-blue-700 dark:text-blue-400'>
            LEARNING LOOP
          </p>
          <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
            {isZh
              ? '精听 → 听写 → 跟读 → 对练 → 复习，完整闭环'
              : 'Listen → Dictate → Shadow → Speak → Review'}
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
                <div className='flex items-center justify-between gap-2'>
                  <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300'>
                    <Icon aria-hidden='true' className='h-5 w-5' />
                  </span>
                  {feature.badgeZh && (
                    <span className='rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700 dark:bg-white/10 dark:text-stone-200'>
                      {isZh ? feature.badgeZh : feature.badgeEn}
                    </span>
                  )}
                </div>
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
              alt: isZh
                ? '下划线盲听填空与自动核对'
                : 'Inline Dictation & Auto-Check',
            },
            {
              src: `${imgPrefix}/05.png`,
              alt: isZh
                ? '可视化成长统计与本地备份'
                : 'Growth Analytics & Local Backup',
            },
          ].map(shot => (
            <div
              key={shot.src}
              className='overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-[0_18px_50px_rgba(29,78,216,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'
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

      {/* Transparent Free vs Pro Comparison */}
      <section id='pricing' className='mx-auto max-w-5xl px-6 py-14 sm:px-8'>
        <div className='text-center'>
          <p className='code-font text-xs font-semibold tracking-[0.16em] text-blue-700 dark:text-blue-400'>
            TRANSPARENT PRICING
          </p>
          <h2 className='heading-font mt-2 text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl'>
            {isZh
              ? '免费版就能认真学，Pro 为高频精练加码'
              : 'Generous Free Tier. Pro When You Want More.'}
          </h2>
          <p className='mx-auto mt-3 max-w-2xl text-sm leading-6 text-stone-600 dark:text-stone-300'>
            {isZh
              ? 'Pro 月度 ¥15/月（首 3 个月 ¥12/月），年度 ¥68/年（含 7 天免费试用）。取消后历史学习记录与本地词库依然完整保留在本机。'
              : 'Pro is ¥15/month (¥12/mo for the first 3 months) or ¥68/year with a 7-day free trial. All local study history stays yours even if you cancel.'}
          </p>
        </div>

        <div className='mt-8 overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none'>
          <div className='overflow-x-auto'>
            <table className='w-full text-left text-xs sm:text-sm'>
              <thead>
                <tr className='border-b border-stone-200/80 bg-stone-50/80 text-[11px] font-semibold text-stone-600 sm:text-xs dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300'>
                  <th className='px-3 py-3 sm:px-5 sm:py-3.5'>
                    {isZh ? '核心模块' : 'Capability'}
                  </th>
                  <th className='px-3 py-3 sm:px-5 sm:py-3.5'>
                    {isZh ? '免费版' : 'Free'}
                  </th>
                  <th className='px-3 py-3 text-blue-700 sm:px-5 sm:py-3.5 dark:text-blue-300'>
                    EchoWeave Pro
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-stone-200/70 dark:divide-white/10'>
                {FREE_VS_PRO_ROWS.map(row => (
                  <tr key={row.enName}>
                    <td className='px-3 py-3 font-medium text-stone-900 sm:px-5 sm:py-3.5 dark:text-stone-100'>
                      {isZh ? row.zhName : row.enName}
                    </td>
                    <td className='px-3 py-3 text-stone-600 sm:px-5 sm:py-3.5 dark:text-stone-300'>
                      {isZh ? row.freeZh : row.freeEn}
                    </td>
                    <td className='px-3 py-3 font-medium text-blue-700 sm:px-5 sm:py-3.5 dark:text-blue-300'>
                      {isZh ? row.proZh : row.proEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className='mx-auto max-w-5xl px-6 pb-20 sm:px-8'>
        <div className='rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#0F1E46] via-[#131C33] to-[#0B0F1A] p-8 text-white shadow-xl sm:p-12'>
          <div className='grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center'>
            <div>
              <p className='code-font text-xs font-semibold tracking-[0.16em] text-blue-300'>
                10 MINUTES A DAY · ZERO ADS
              </p>
              <h2 className='heading-font mt-3 text-2xl font-bold sm:text-3xl'>
                {isZh
                  ? '今天就开始第一段精听与 AI 对练'
                  : 'Start Your First Listening & AI Speaking Session'}
              </h2>
              <ul className='mt-5 space-y-2.5 text-sm text-blue-50/90'>
                {(isZh
                  ? [
                      '免费畅用 51.4 万离线词典、21 套情景课、14 套盲打词包与每月 15 轮 AI 对练',
                      'Pro 年度 ¥68（含 7 天免费试用），解锁全部 60 套场景、6 款 HD 音色与无限 AI 口语',
                      '原生支持 iPhone、iPad、Mac 与 Apple Watch，私有 iCloud 自动同步进度',
                    ]
                  : [
                      'Free 514k offline dictionary, 21 scenarios, 14 typing packs & 15 monthly AI turns',
                      'Pro at ¥68/yr (7-day free trial) unlocks all 60 scenarios, 6 HD voices & unlimited AI coaching',
                      'Native iPhone, iPad, Mac & Apple Watch apps with private iCloud progress sync',
                    ]
                ).map(line => (
                  <li key={line} className='flex items-start gap-2.5'>
                    <Check
                      aria-hidden='true'
                      className='mt-0.5 h-4 w-4 shrink-0 text-blue-400'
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
                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-400 active:scale-95 md:w-auto'
              >
                <Download aria-hidden='true' className='h-4 w-4' />
                {isZh
                  ? '前往 App Store 下载回声英语'
                  : 'Get EchoWeave on App Store'}
                <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
              </a>
              <div className='flex flex-wrap justify-center gap-4 pt-2 text-xs text-blue-200/80 md:justify-end'>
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
