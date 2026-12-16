import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '此刻 · Now',
  description:
    'Talljack 最近正在做什么：AI 底层与 Agent 系列写作、原生 iOS / macOS 应用打磨与工程实践。',
  alternates: {
    canonical: 'https://talljack.me/now',
  },
}

const currentTracks = [
  {
    index: '01',
    title: '连载《从零到 AI Agent》博客系列',
    status: '进行中',
    description:
      '把自己在动手复现 MiniGPT、Transformer、LoRA 微调、RAG、Tool Calling 到多 Agent 编排过程中的真实代码与踩坑记录整理成系列长文，让想从“调 API”过渡到“吃透原理”的开发者少走弯路。',
    href: '/blog?series=%E4%BB%8E%E9%9B%B6%E5%88%B0%20AI%20Agent',
    linkLabel: '阅读系列专栏',
  },
  {
    index: '02',
    title: '持续迭代独立 App 矩阵',
    status: '持续交付',
    description:
      '重点打磨 KeyBox 密钥盒、拾票 Pino、毛豆漫行 RoveDrive、日迹 DayMark 与回声英语 EchoWeave 的真实使用体验，围绕本地优先、原生手感与极低成本的边缘 AI 能力做长期迭代。',
    href: '/apps',
    linkLabel: '查看全部应用',
  },
  {
    index: '03',
    title: '沉淀个人 AI 工程工作流',
    status: '日常实践',
    description:
      '把反复验证过的开发、测试、安全审计、写作与发布流程沉淀成可复用的 Agent Skills 与 MCP 工具，让一个人也能维持稳定、高质量的产品交付节奏。',
    href: 'https://github.com/Talljack/skills',
    linkLabel: 'GitHub / skills',
    external: true,
  },
]

const focusNotes = [
  {
    label: '写作节奏',
    content:
      '长文沉淀在 talljack.me，短复盘和工具实测同步分享在 X (@Talljackcv)。',
  },
  {
    label: '技术关注',
    content:
      'Swift 6 / SwiftUI 原生性能、Next.js App Router、Cloudflare Workers 边缘 AI 与本地优先存储架构。',
  },
  {
    label: '原则提醒',
    content:
      '少做宏大叙事，多交付能解决具体摩擦的小而美软件；先跑通闭环，再从真实反馈里生长。',
  },
]

export default function NowPage() {
  return (
    <div className='mx-auto max-w-4xl px-6 pb-20 sm:px-8'>
      <header className='grid gap-10 border-b border-stone-300/70 pb-14 pt-8 dark:border-white/10 md:grid-cols-[0.7fr_1.3fr] md:pt-14'>
        <div>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            NOW / 2026
          </p>
          <h1 className='heading-font mt-4 text-4xl font-semibold tracking-[-0.022em] text-stone-950 dark:text-stone-100 sm:text-5xl'>
            此刻正在做的事。
          </h1>
        </div>
        <div className='space-y-4 text-pretty text-base leading-8 text-stone-600 dark:text-stone-300'>
          <p>
            这是一个受{' '}
            <a
              href='https://nownownow.com/about'
              target='_blank'
              rel='noreferrer'
              className='underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:decoration-stone-600 dark:hover:text-white'
            >
              /now 页面运动
            </a>{' '}
            启发的动态快照——如果一位许久未见的朋友问我「最近在忙什么」，这就是我此刻的回答。
          </p>
          <p className='code-font text-xs text-stone-500 dark:text-stone-400'>
            最后更新：2026 年 12 月 · 中国
          </p>
        </div>
      </header>

      <section className='grid gap-10 border-b border-stone-300/70 py-14 dark:border-white/10 md:grid-cols-[0.7fr_1.3fr]'>
        <div>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            MAIN THREADS
          </p>
          <h2 className='heading-font mt-3 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
            主线推进
          </h2>
        </div>

        <div className='divide-y divide-stone-300/70 border-y border-stone-300/70 dark:divide-white/10 dark:border-white/10'>
          {currentTracks.map(track => (
            <div key={track.index} className='py-6'>
              <div className='flex items-center justify-between gap-3'>
                <div className='flex items-baseline gap-3'>
                  <span className='code-font text-xs text-stone-400'>
                    {track.index}
                  </span>
                  <h3 className='text-lg font-semibold text-stone-950 dark:text-stone-100'>
                    {track.title}
                  </h3>
                </div>
                <span className='code-font shrink-0 rounded-full bg-lime-100/80 px-2.5 py-0.5 text-[11px] font-medium text-lime-800 dark:bg-lime-950/60 dark:text-lime-300'>
                  {track.status}
                </span>
              </div>
              <p className='mt-3 pl-7 text-sm leading-7 text-stone-600 dark:text-stone-300'>
                {track.description}
              </p>
              <div className='mt-3 pl-7'>
                {track.external ? (
                  <a
                    href={track.href}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex items-center gap-1 text-xs font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:decoration-stone-600 dark:hover:text-white'
                  >
                    {track.linkLabel}
                    <ArrowUpRight aria-hidden='true' className='h-3.5 w-3.5' />
                  </a>
                ) : (
                  <Link
                    href={track.href}
                    className='inline-flex items-center gap-1 text-xs font-medium text-stone-700 underline decoration-lime-400 decoration-2 underline-offset-4 hover:text-stone-950 dark:text-stone-200 dark:hover:text-white'
                  >
                    {track.linkLabel}
                    <ArrowUpRight aria-hidden='true' className='h-3.5 w-3.5' />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className='grid gap-10 py-14 md:grid-cols-[0.7fr_1.3fr]'>
        <div>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            NOTES
          </p>
          <h2 className='heading-font mt-3 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
            近期状态
          </h2>
        </div>

        <dl className='space-y-6'>
          {focusNotes.map(note => (
            <div key={note.label}>
              <dt className='text-sm font-semibold text-stone-950 dark:text-stone-100'>
                {note.label}
              </dt>
              <dd className='mt-1.5 text-sm leading-7 text-stone-600 dark:text-stone-300'>
                {note.content}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
