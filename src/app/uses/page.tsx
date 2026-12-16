import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '工具 · Uses',
  description:
    'Talljack 日常使用的开发栈、AI 编码工作流、自研效率工具与软硬件清单。',
  alternates: {
    canonical: 'https://talljack.me/uses',
  },
}

interface UseItem {
  name: string
  description: string
  href?: string
  external?: boolean
  tag?: string
}

const sections: { eyebrow: string; title: string; items: UseItem[] }[] = [
  {
    eyebrow: 'BUILT BY ME',
    title: '自己写、自己天天用的',
    items: [
      {
        name: 'KeyBox 密钥盒',
        description:
          '本地优先的密码、2FA 验证器与 AI Agent 密钥保险库。通过 MCP 让 Agent 调用命令和 API 时全程零明文泄露。',
        href: '/keybox',
        tag: 'iOS · macOS · MCP',
      },
      {
        name: 'Menu Hub',
        description:
          '解决 MacBook 刘海屏菜单栏图标被挤走的问题，纯公开系统 API，键盘秒搜和唤起菜单栏工具。',
        href: '/menu-hub',
        tag: 'macOS',
      },
      {
        name: '日迹 DayMark',
        description:
          '无感记录每天的步数、停留足迹与生活片段，回看一个月的生活节奏。',
        href: '/daymark',
        tag: 'iOS · watchOS',
      },
      {
        name: 'EchoType & 回声英语',
        description:
          '用真实文章、视频和音频做影子跟读与精听训练，顺便检验自己的 AI 发音评分与复习算法。',
        href: '/echo-learn',
        tag: 'iOS · Web',
      },
    ],
  },
  {
    eyebrow: 'DEV & AI STACK',
    title: '开发与 AI 工作流',
    items: [
      {
        name: 'AI Coding Agents + Skills',
        description:
          '日常以多 Agent 协作完成需求拆解、编码、代码审查与验证，把重复流程沉淀成开源 Agent Skills。',
        href: 'https://github.com/Talljack/skills',
        external: true,
        tag: 'WORKFLOW',
      },
      {
        name: 'Xcode + Swift 6 / SwiftUI',
        description:
          '所有 Apple 生态原生应用的主力栈：SwiftData 本地持久化、StoreKit 2 订阅与 WidgetKit 小组件。',
        tag: 'NATIVE',
      },
      {
        name: 'Next.js + Tailwind CSS + Vercel',
        description:
          'Web SaaS 与个人博客的标准组合，搭配 Supabase / Upstash Redis 与 Cloudflare Workers 处理轻量边缘 AI 接口。',
        tag: 'WEB',
      },
      {
        name: 'PyTorch + Google Colab',
        description:
          '学习与复现模型底层（MiniGPT、Transformer、LoRA、RAG）的实验环境，文章里的代码都在 Colab T4 实跑验证。',
        tag: 'AI LAB',
      },
    ],
  },
  {
    eyebrow: 'EVERYDAY APPS',
    title: '日常效率与写作',
    items: [
      {
        name: 'Markdown + Git',
        description:
          '所有博客文章和学习笔记以纯 Markdown 管理，版本清晰、随时可迁移，不依赖封闭平台。',
        tag: 'WRITING',
      },
      {
        name: 'Ghostty / iTerm2 + zsh',
        description:
          '终端优先的开发习惯，配合 gh CLI、vercel CLI、wrangler 与自建脚本完成一键构建和发布。',
        tag: 'TERMINAL',
      },
    ],
  },
]

export default function UsesPage() {
  return (
    <div className='mx-auto max-w-4xl px-6 pb-20 sm:px-8'>
      <header className='grid gap-10 border-b border-stone-300/70 pb-14 pt-8 dark:border-white/10 md:grid-cols-[0.7fr_1.3fr] md:pt-14'>
        <div>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            USES / TOOLKIT
          </p>
          <h1 className='heading-font mt-4 text-4xl font-semibold tracking-[-0.022em] text-stone-950 dark:text-stone-100 sm:text-5xl'>
            我每天在用的工具。
          </h1>
        </div>
        <div className='space-y-4 text-pretty text-base leading-8 text-stone-600 dark:text-stone-300'>
          <p>
            工具不会替你完成思考，但顺手的工具能把摩擦降到最低。这里记录了我日常写代码、做原生应用、实验
            AI 模型以及写博客时真正高频在用的软件与技术栈。
          </p>
        </div>
      </header>

      {sections.map((section, idx) => (
        <section
          key={section.eyebrow}
          className={`grid gap-10 py-14 md:grid-cols-[0.7fr_1.3fr] ${
            idx < sections.length - 1
              ? 'border-b border-stone-300/70 dark:border-white/10'
              : ''
          }`}
        >
          <div>
            <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
              {section.eyebrow}
            </p>
            <h2 className='heading-font mt-3 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
              {section.title}
            </h2>
          </div>

          <div className='divide-y divide-stone-300/70 border-y border-stone-300/70 dark:divide-white/10 dark:border-white/10'>
            {section.items.map(item => {
              const content = (
                <div className='py-5'>
                  <div className='flex items-center justify-between gap-3'>
                    <h3 className='font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                      {item.name}
                    </h3>
                    <div className='flex items-center gap-2 shrink-0'>
                      {item.tag && (
                        <span className='code-font rounded bg-stone-100 px-2 py-0.5 text-[10px] text-stone-500 dark:bg-white/10 dark:text-stone-300'>
                          {item.tag}
                        </span>
                      )}
                      {item.href && (
                        <ArrowUpRight
                          aria-hidden='true'
                          className='h-4 w-4 text-stone-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        />
                      )}
                    </div>
                  </div>
                  <p className='mt-2 text-sm leading-6 text-stone-600 dark:text-stone-400'>
                    {item.description}
                  </p>
                </div>
              )

              if (item.href && item.external) {
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target='_blank'
                    rel='noreferrer'
                    className='group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500'
                  >
                    {content}
                  </a>
                )
              }

              if (item.href) {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className='group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500'
                  >
                    {content}
                  </Link>
                )
              }

              return <div key={item.name}>{content}</div>
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
