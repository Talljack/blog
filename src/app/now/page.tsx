import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '此刻 · Now',
  description:
    'Talljack 最近正在做什么：原生 iOS / macOS App 开发、《从零到 AI Agent》系列连载与 AI 工程工作流实践。',
  alternates: {
    canonical: 'https://talljack.me/now',
  },
}

const currentTracks = [
  {
    index: '01',
    title: '原生 iOS / macOS 独立 App 开发与打磨',
    status: '当前重心',
    description:
      '这段时间核心精力放在独立 App 研发与产品化打磨上：围绕本地优先、原生 Swift 6 手感与低成本边缘 AI，持续推进 KeyBox 密钥盒、拾票 Pino、毛豆漫行 RoveDrive、日迹 DayMark 与回声英语 EchoWeave 的功能迭代与上架体验。',
    href: '/tools',
    linkLabel: '查看全部应用与工具',
  },
  {
    index: '02',
    title: '系统学习「从大模型到 AI Agent」完整链路（连载至 EP03）',
    status: '深度实践',
    description:
      '坚持不靠黑盒框架，一条线亲手跑通：手搓 MiniGPT（EP01）→ 故意训崩读懂 Loss（EP02）→ 4.59 GB 显存 QLoRA 微调 1.5B（EP03）→ 野生脏票据与 GGUF 本地部署（EP04），再往后推进透明 RAG、Agent while 循环、MCP 协议与确定性 Eval。',
    href: '/blog?series=%E4%BB%8E%E9%9B%B6%E5%88%B0%20AI%20Agent',
    linkLabel: '阅读系列专栏',
  },
  {
    index: '03',
    title: '用 Gemini Neon + my-skills 打磨单人研发流水线',
    status: '日常实践',
    description:
      '主力编码协作工具切换到了 Gemini Neon，配合自研并开源的 20 个 Agent Skills（如 product-readme-writer、blog-adversarial-council、product-adversarial-council）和 KeyBox 零明文密钥，把一个人做产品、审代码、写文档的闭环跑顺。',
    href: 'https://github.com/Talljack/my-skills',
    linkLabel: 'GitHub / my-skills',
    external: true,
  },
]

const notDoingList = [
  '不为了追热点做无护城河的套壳新 App，优先把已上线的几款核心产品打透。',
  '能靠受限解码（Constrained Decoding）或简单确定性规则解决的问题，绝不盲目上微调。',
  '不写没有跑过真实代码、没有一手日志与数据的纯概念搬运文章。',
]

const focusNotes = [
  {
    label: '当前工具',
    content:
      'App 开发主力使用 Gemini Neon 配合 T3 Code / Xcode / Swift 6；大模型与 Agent 实验用 PyTorch、PEFT、Colab T4 与 Ollama/GGUF，后端采用 Cloudflare Workers 与 Upstash Redis。',
  },
  {
    label: '写作与分享',
    content:
      '深度长文与完整实验记录沉淀在 talljack.me，日常开发切片与工具实测同步发在 X（@Talljackcv）。',
  },
  {
    label: '欢迎交流',
    content:
      '如果你也在做独立 iOS/macOS App、本地优先工具，或者正在从零动手学微调与 AI Agent，欢迎直接在博客文章底部免登录留言，或在 X 找我聊。',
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
        <div className='space-y-4 text-pretty text-base leading-8 text-stone-600 dark:text-stone-300 md:self-end'>
          <p>
            记录最近正在写的系列、持续打磨的独立
            App，以及当下真正在用的工具与取舍。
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

      <section className='grid gap-10 border-b border-stone-300/70 py-14 dark:border-white/10 md:grid-cols-[0.7fr_1.3fr]'>
        <div>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            NOT DOING
          </p>
          <h2 className='heading-font mt-3 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
            刻意不做
          </h2>
        </div>

        <ul className='space-y-3.5 text-sm leading-7 text-stone-600 dark:text-stone-300'>
          {notDoingList.map(item => (
            <li key={item} className='flex items-start gap-2.5'>
              <span className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400 dark:bg-stone-500' />
              <span>{item}</span>
            </li>
          ))}
        </ul>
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
