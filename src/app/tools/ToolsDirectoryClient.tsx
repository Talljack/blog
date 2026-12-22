'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Blocks,
  Download,
  Github,
  Globe,
  Terminal,
  Wrench,
} from 'lucide-react'
import { allApps } from '@/data/apps'
import { openSourceProjects } from '@/data/projects'
import { AppIconTile } from '@/components/AppLandingTemplate'

type FilterKey = 'all' | 'ios' | 'macos' | 'web' | 'skills' | 'opensource'

interface ToolkitItem {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  href: string
  category: 'skills' | 'opensource'
  badge: string
}

const skillsAndMcpItems: ToolkitItem[] = [
  {
    id: 'skills',
    name: 'skills（19 个开源 Agent Skills 合集）',
    tagline:
      '面向 Claude Code、Codex、Cursor、Antigravity 与 OpenCode 的开源 Agent Skills 合集，支持 npx skills add Talljack/skills 一键安装。',
    description:
      '涵盖产品 README 写作与审计、多角色对抗评审、AI Agent 棘轮自迭代、零明文密钥、SaaS 安全与支付闭环、独立 iOS 全生命周期与多平台分发。',
    tags: ['19 Skills', 'npx skills add', 'MIT'],
    href: 'https://github.com/Talljack/skills',
    category: 'skills',
    badge: '19 SKILLS',
  },
  {
    id: 'product-readme-writer',
    name: 'product-readme-writer',
    tagline:
      '基于真实代码库的高转化双语产品 README 写作与审计技能，内置 7 类产品原型蓝图与零依赖 audit-readme.mjs 自动打分脚本。',
    description:
      '支持 Whole-README / Asset-Only / Read-Only Audit 三种模式与亮暗双主题 SVG。',
    tags: ['README', '7 Archetypes', 'Auditor'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/product-readme-writer',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'product-adversarial-council',
    name: 'product-adversarial-council',
    tagline:
      '基于真实代码盘点的多角色产品与架构对抗评审委员会，2 轮独立开火与交叉反驳排查 Bug、安全漏洞、UX 断点与变现漏斗。',
    description: '配合 council-verdict-executor 闭环执行与真机/线上验证。',
    tags: ['Product Audit', 'Adversarial', 'iOS & SaaS'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/product-adversarial-council',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'blog-adversarial-council',
    name: 'blog-adversarial-council',
    tagline:
      '技术大拿 × 想学习的普通开发者 × 逻辑与可读性编辑三角色博客对抗审稿，输出带精确段落定位的 P0/P1/P2 改稿判决书。',
    description:
      '发布深度技术长文前的质量防线，专治技术硬伤、逻辑跳步与隐性 AI 味。',
    tags: ['Blog Review', '3-Role Debate', 'Verdict'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/blog-adversarial-council',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'ai-agent-feature-playbook',
    name: 'ai-agent-feature-playbook',
    tagline:
      'Web SaaS 与 iOS 应用中 Multi-Turn AI Chat / Agent 功能的工程架构、成本护栏与 6 步棘轮自迭代评测手册。',
    description:
      '包含并发评测、20 条确定性自动裁判与基于线上反馈的动态评测集扩展。',
    tags: ['AI Agent', 'Ratchet Eval', 'Cost Control'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/ai-agent-feature-playbook',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'saas-security-audit',
    name: 'saas-security-audit',
    tagline:
      'Next.js + Supabase + Vercel Web SaaS 上线前安全、支付、数据完整性、AI 成本与 390px 移动端红线体检清单。',
    description: '与 saas-stripe-billing-loop、saas-og-viral-assets 配套使用。',
    tags: ['Security', 'Next.js', 'Supabase'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/saas-security-audit',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'ios-indie-app-workflow',
    name: 'ios-indie-app-workflow',
    tagline:
      '独立 iOS App 从选题设计、Swift 6 + StoreKit 2 研发、4 层真机验收到 App Store 截屏上架的 8 阶段全链路手册。',
    description: '配套 ios-indie-growth-playbook 覆盖变现、ASO 与冷启动。',
    tags: ['iOS', 'Swift 6', 'StoreKit 2'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/ios-indie-app-workflow',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'keybox-secrets',
    name: 'keybox-secrets',
    tagline:
      '配合 KeyBox MCP 与 kb CLI 的零明文密钥工作流，确保 API Key、Token 与账号凭据绝不进入模型上下文或 .env。',
    description: '与 macOS/iOS 端 KeyBox 密钥盒联动，Touch ID 审批后内存注入。',
    tags: ['Zero-Leak', 'KeyBox MCP', 'Secrets'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/keybox-secrets',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'indie-content-repurposer',
    name: 'indie-content-repurposer',
    tagline:
      '一鱼四吃：把产品发布、里程碑或精选工具改写为 X、小红书、即刻、V2EX 原生去 AI 味文案。',
    description: '配套 indie-story-curator 与 indie-toolkit-curator 使用。',
    tags: ['Distribution', 'X / XHS / V2EX', 'Launch'],
    href: 'https://github.com/Talljack/skills/tree/main/skills/indie-content-repurposer',
    category: 'skills',
    badge: 'SKILL',
  },
  {
    id: 'content-manager-mcp',
    name: 'content-manager-mcp',
    tagline: '处理 Markdown、生成文档与检索本地笔记的 MCP Server。',
    description:
      '让 AI Agent 通过标准 Model Context Protocol 安全读写 Markdown 内容库、检索笔记和自动化内容整理。',
    tags: ['MCP', 'TypeScript', 'Markdown'],
    href: 'https://github.com/Talljack/content-manager-mcp',
    category: 'skills',
    badge: 'MCP',
  },
  {
    id: 'ios-qa-agent',
    name: 'ios-qa-agent',
    tagline:
      '本地优先的 iOS Simulator AI QA Agent，自动适配 UI 变化并输出带截图证据链的验收结论。',
    description:
      '专为独立 iOS 开发者设计的自动化模拟器巡检助手，自动发现界面回归与交互异常。',
    tags: ['iOS QA', 'AI Agent', 'Local-First'],
    href: 'https://github.com/Talljack/ios-qa-agent',
    category: 'skills',
    badge: 'AI AGENT',
  },
  {
    id: 'mcp-server-trending',
    name: 'mcp_server_trending',
    tagline: '面向独立开发者的热门趋势榜单 MCP Server。',
    description:
      '通过 MCP 直接在 AI 对话里拉取独立开发者关注的热门趋势榜单与高频信号。',
    tags: ['MCP', 'Trending', 'Indie'],
    href: 'https://github.com/Talljack/mcp_server_trending',
    category: 'skills',
    badge: 'MCP',
  },
]

const dailyStackGroups = [
  {
    label: 'AI Coding 与 Agent 编排',
    items: [
      'Gemini Neon（主力推理与编码协作）',
      'T3 Code · Claude Code · Codex · Antigravity',
      '自研 Agent Skills 工作流 + KeyBox MCP 零明文密钥',
    ],
  },
  {
    label: '大模型训练与 AI Agent 实验',
    items: [
      'PyTorch · Transformers · PEFT · bitsandbytes（手搓模型与 QLoRA 微调）',
      'Google Colab (T4) · llama.cpp · Ollama · GGUF 本地量化推理',
      '手写透明 RAG · Tool Calling · 确定性 Eval 与 Ratchet 自迭代评测',
    ],
  },
  {
    label: '原生 App 开发',
    items: [
      'Xcode · Swift 6 · SwiftUI · SwiftData + CloudKit',
      'StoreKit 2 · WidgetKit · App Intents · Apple Vision OCR',
      'XcodeGen 声明式工程管理与真机自动化验收',
    ],
  },
  {
    label: 'Web、边缘服务与本地优先',
    items: [
      'Next.js 16 (App Router) · TypeScript · Tailwind CSS · Vercel',
      'Cloudflare Workers + Durable Objects · Upstash Redis · Supabase · Resend',
      '自研日常工具：KeyBox 密钥盒 · Menu Hub · 拾票 Pino',
    ],
  },
]

const communitySkillsPicks = [
  {
    name: 'taste-skill',
    author: 'Leonxlnx',
    description:
      '反「AI 模板味」的前端设计技能，自带真实浏览器视觉验收门禁，做官网与 Landing Page 质感提升非常明显。',
    href: 'https://github.com/Leonxlnx/taste-skill',
    tag: 'FRONTEND',
  },
  {
    name: 'superpowers',
    author: 'obra',
    description:
      '系统化开发工作流（brainstorming、systematic-debugging、verification-before-completion），防止 AI 写代码跳过思考和验证。',
    href: 'https://github.com/obra/superpowers',
    tag: 'WORKFLOW',
  },
  {
    name: 'agent-browser',
    author: 'vercel-labs',
    description:
      '专为 AI Agent 设计的浏览器自动化 CLI，网页巡检、表单交互与线上验收比裸写脚本稳得多。',
    href: 'https://github.com/vercel-labs/agent-browser',
    tag: 'BROWSER',
  },
  {
    name: 'baoyu-skills',
    author: 'jimliu',
    description:
      '宝玉开源的内容生产技能全家桶：文章配图、封面图、信息图、Markdown 转公众号与 X 发布。',
    href: 'https://github.com/jimliu/baoyu-skills',
    tag: 'CONTENT',
  },
  {
    name: 'Waza',
    author: 'tw93',
    description:
      'Tw93 开源的日常工程技能组（design / check / health / hunt），轻量实用。',
    href: 'https://github.com/tw93/Waza',
    tag: 'ENGINEERING',
  },
  {
    name: 'ui-ux-pro-max',
    author: 'nextlevelbuilder',
    description:
      '内置 50+ 视觉风格、161 套配色与字体搭配的 UI/UX 设计智库，跨 Web 与 SwiftUI 都好用。',
    href: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    tag: 'UI / UX',
  },
  {
    name: 'Humanizer-zh',
    author: 'op7418',
    description:
      '专门清理中文文章里的 AI 腔、空话与模板句（英文版配合 blader/humanizer），写完长文必过一遍。',
    href: 'https://github.com/op7418/Humanizer-zh',
    tag: 'WRITING',
  },
  {
    name: 'hyperframes',
    author: 'heygen-com',
    description:
      '用 HTML/CSS/GSAP 确定性渲染产品发布片与动效视频，适合独立开发者低成本做 App 宣传片。',
    href: 'https://github.com/heygen-com/hyperframes',
    tag: 'VIDEO',
  },
]

const openSourceItems: ToolkitItem[] = openSourceProjects
  .filter(
    p =>
      p.name !== 'Agent Skills' &&
      p.name !== 'skills' &&
      p.name !== 'content-manager-mcp'
  )
  .map(p => ({
    id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: p.name,
    tagline: p.description,
    description: p.description,
    tags: [p.meta],
    href: p.href,
    category: 'opensource' as const,
    badge: p.meta,
  }))

const allToolkitItems: ToolkitItem[] = [
  ...skillsAndMcpItems,
  ...openSourceItems,
]

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'ios', label: 'iOS / watchOS' },
  { key: 'macos', label: 'macOS' },
  { key: 'web', label: 'Web / AI' },
  { key: 'skills', label: 'Skills & MCP' },
  { key: 'opensource', label: '开源插件' },
]

export default function ToolsDirectoryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const filteredApps = allApps.filter(app => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'ios') {
      return (
        app.category === 'ios' || app.platforms.some(p => p.includes('iOS'))
      )
    }
    if (activeFilter === 'macos') {
      return (
        app.category === 'macos' || app.platforms.some(p => p.includes('macOS'))
      )
    }
    if (activeFilter === 'web') return app.category === 'web'
    return false
  })

  const filteredToolkit = allToolkitItems.filter(item => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'skills') return item.category === 'skills'
    if (activeFilter === 'opensource') return item.category === 'opensource'
    return false
  })

  const getCount = (key: FilterKey) => {
    if (key === 'all') return allApps.length + allToolkitItems.length
    if (key === 'ios') {
      return allApps.filter(
        a => a.category === 'ios' || a.platforms.some(p => p.includes('iOS'))
      ).length
    }
    if (key === 'macos') {
      return allApps.filter(
        a =>
          a.category === 'macos' || a.platforms.some(p => p.includes('macOS'))
      ).length
    }
    if (key === 'web') return allApps.filter(a => a.category === 'web').length
    if (key === 'skills') return skillsAndMcpItems.length
    return openSourceItems.length
  }

  return (
    <div className='mx-auto max-w-5xl px-6 pb-24 sm:px-8'>
      <section className='border-b border-stone-300/70 pb-10 pt-8 dark:border-white/10 md:pt-12'>
        <p className='code-font text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          TOOLS &amp; APPS · {allApps.length} APPS · {allToolkitItems.length}{' '}
          REPOS &amp; TOOLS
        </p>
        <h1 className='heading-font mt-3 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
          应用、Skills 与开源工具
        </h1>
        <p className='mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          这里收纳我构建的全部产品与开发工具：包括原生 iOS / macOS / watchOS
          应用、AI Web 产品，以及面向 AI Coding 的 Agent Skills、MCP Server
          和开源插件。
        </p>

        {/* Filter Pills */}
        <div className='mt-7 flex flex-wrap gap-2'>
          {filters.map(filter => {
            const active = activeFilter === filter.key
            const count = getCount(filter.key)

            return (
              <button
                key={filter.key}
                type='button'
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-stone-950 text-white dark:bg-lime-300 dark:text-stone-950'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.12]'
                }`}
              >
                {filter.label}
                <span
                  className={`code-font text-[11px] ${
                    active ? 'opacity-80' : 'text-stone-400 dark:text-stone-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Apps Section */}
      {filteredApps.length > 0 && (
        <section className='mt-10'>
          {activeFilter === 'all' && (
            <div className='mb-5 flex items-center justify-between'>
              <h2 className='heading-font text-lg font-semibold text-stone-950 dark:text-stone-100'>
                原生与 Web 应用
              </h2>
              <span className='code-font text-xs text-stone-400'>
                {filteredApps.length} APPS
              </span>
            </div>
          )}

          <div className='grid gap-5 md:grid-cols-2'>
            {filteredApps.map(app => (
              <article
                key={app.slug}
                className='group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(28,25,23,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-none dark:hover:border-white/20'
              >
                <div>
                  <div className='flex items-start justify-between gap-4'>
                    <div className='flex items-center gap-3.5'>
                      <AppIconTile app={app} size='md' />
                      <div>
                        <Link
                          href={app.route}
                          className='heading-font text-xl font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'
                        >
                          {app.name}
                        </Link>
                        <div className='mt-1 flex flex-wrap gap-1.5'>
                          {app.platforms.map(p => (
                            <span
                              key={p}
                              className='code-font rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-white/10 dark:text-stone-300'
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className='mt-4 text-sm font-medium leading-6 text-stone-800 dark:text-stone-200'>
                    {app.tagline}
                  </p>
                  <p className='mt-2 line-clamp-3 text-sm leading-6 text-stone-500 dark:text-stone-400'>
                    {app.description}
                  </p>
                </div>

                <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/70 pt-4 dark:border-white/10'>
                  <Link
                    href={app.route}
                    className='inline-flex items-center gap-1 text-sm font-semibold text-stone-950 underline decoration-lime-400 decoration-2 underline-offset-4 dark:text-stone-100'
                  >
                    产品介绍
                    <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
                  </Link>

                  <div className='flex flex-wrap items-center gap-2'>
                    {app.appStoreUrl && (
                      <a
                        href={app.appStoreUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        App Store
                      </a>
                    )}

                    {app.webUrl && (
                      <a
                        href={app.webUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-lime-300 px-3 py-1.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-lime-200'
                      >
                        <Globe aria-hidden='true' className='h-3.5 w-3.5' />
                        在线体验
                      </a>
                    )}

                    {!app.appStoreUrl && !app.webUrl && app.macDownloadUrl && (
                      <a
                        href={app.macDownloadUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                      >
                        <Download aria-hidden='true' className='h-3.5 w-3.5' />
                        下载 macOS
                      </a>
                    )}

                    {!app.appStoreUrl &&
                      !app.webUrl &&
                      !app.macDownloadUrl &&
                      app.statusBadge && (
                        <span className='code-font rounded-lg border border-stone-200/80 bg-stone-100/80 px-2.5 py-1 text-[11px] font-medium text-stone-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300'>
                          {app.statusBadge}
                        </span>
                      )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills, MCP & Open Source Tools Section */}
      {filteredToolkit.length > 0 && (
        <section className={filteredApps.length > 0 ? 'mt-14' : 'mt-10'}>
          {activeFilter === 'all' && (
            <div className='mb-5 flex items-center justify-between'>
              <h2 className='heading-font text-lg font-semibold text-stone-950 dark:text-stone-100'>
                Agent Skills、MCP 与开源工具
              </h2>
              <span className='code-font text-xs text-stone-400'>
                {filteredToolkit.length} REPOS
              </span>
            </div>
          )}

          <div className='grid gap-4 md:grid-cols-2'>
            {filteredToolkit.map(item => (
              <a
                key={item.id}
                href={item.href}
                target='_blank'
                rel='noreferrer'
                className='group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
              >
                <div>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-center gap-2.5'>
                      <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lime-100/80 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300'>
                        {item.category === 'skills' ? (
                          <Blocks className='h-4 w-4' />
                        ) : item.badge === 'VS CODE' ? (
                          <Terminal className='h-4 w-4' />
                        ) : (
                          <Wrench className='h-4 w-4' />
                        )}
                      </span>
                      <h3 className='heading-font text-base font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                        {item.name}
                      </h3>
                    </div>
                    <span className='code-font shrink-0 rounded bg-stone-200/70 px-2 py-0.5 text-[10px] text-stone-600 dark:bg-white/10 dark:text-stone-300'>
                      {item.badge}
                    </span>
                  </div>

                  <p className='mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400'>
                    {item.tagline}
                  </p>
                </div>

                <div className='mt-4 flex items-center justify-between pt-3 border-t border-stone-200/60 dark:border-white/10'>
                  <div className='flex flex-wrap gap-1.5'>
                    {item.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className='code-font rounded bg-stone-200/60 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-white/[0.08] dark:text-stone-400'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className='inline-flex items-center gap-1 text-xs font-medium text-stone-500 group-hover:text-stone-900 dark:text-stone-400 dark:group-hover:text-stone-100'>
                    <Github className='h-3.5 w-3.5' />
                    查看源码
                    <ArrowUpRight className='h-3.5 w-3.5' />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Daily Stack / Uses Section */}
      {activeFilter === 'all' && (
        <section className='mt-16 border-t border-stone-300/70 pt-12 dark:border-white/10'>
          <div className='mb-6 flex flex-wrap items-end justify-between gap-3'>
            <div>
              <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
                USES / DAILY STACK
              </p>
              <h2 className='heading-font mt-2 text-lg font-semibold text-stone-950 dark:text-stone-100'>
                我日常在用的工具栈
              </h2>
            </div>
            <code className='code-font rounded-lg border border-stone-200/80 bg-stone-100/80 px-3 py-1.5 text-xs text-stone-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300'>
              npx skills add Talljack/skills
            </code>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            {dailyStackGroups.map(group => (
              <div
                key={group.label}
                className='rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.025]'
              >
                <h3 className='heading-font text-sm font-semibold text-stone-950 dark:text-stone-100'>
                  {group.label}
                </h3>
                <ul className='mt-3 space-y-2 text-sm leading-6 text-stone-600 dark:text-stone-400'>
                  {group.items.map(item => (
                    <li key={item} className='flex items-start gap-2'>
                      <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500 dark:bg-lime-300' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Community Skills Recommendations */}
          <div className='mt-12'>
            <div className='mb-5 flex flex-wrap items-end justify-between gap-2'>
              <div>
                <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
                  COMMUNITY PICKS · SKILLS I USE DAILY
                </p>
                <h3 className='heading-font mt-1.5 text-base font-semibold text-stone-950 dark:text-stone-100'>
                  我日常在用的社区开源 Skills（非本人作品，直链原作者）
                </h3>
              </div>
              <span className='code-font text-xs text-stone-400'>
                {communitySkillsPicks.length} PICKS
              </span>
            </div>

            <div className='grid gap-3.5 sm:grid-cols-2'>
              {communitySkillsPicks.map(skill => (
                <a
                  key={skill.name}
                  href={skill.href}
                  target='_blank'
                  rel='noreferrer'
                  className='group flex flex-col justify-between rounded-xl border border-stone-200/80 bg-white/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20'
                >
                  <div>
                    <div className='flex items-center justify-between gap-2'>
                      <div className='flex items-center gap-2'>
                        <span className='heading-font text-sm font-semibold text-stone-950 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                          {skill.name}
                        </span>
                        <span className='code-font text-[11px] text-stone-400'>
                          by {skill.author}
                        </span>
                      </div>
                      <span className='code-font rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-500 dark:bg-white/[0.08] dark:text-stone-400'>
                        {skill.tag}
                      </span>
                    </div>
                    <p className='mt-2 text-xs leading-5 text-stone-600 dark:text-stone-400'>
                      {skill.description}
                    </p>
                  </div>
                  <div className='mt-3 flex items-center justify-end gap-1 text-[11px] font-medium text-stone-400 group-hover:text-stone-900 dark:group-hover:text-stone-100'>
                    <Github className='h-3 w-3' />
                    原作者仓库
                    <ArrowUpRight className='h-3 w-3' />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
