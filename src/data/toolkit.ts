import { openSourceProjects } from '@/data/projects'

export interface ToolkitItem {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  href: string
  category: 'skills' | 'opensource'
  badge: string
}

export const skillsAndMcpItems: ToolkitItem[] = [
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

export const dailyStackGroups = [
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

export const communitySkillsPicks = [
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

export const openSourceItems: ToolkitItem[] = openSourceProjects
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

export const allToolkitItems: ToolkitItem[] = [
  ...skillsAndMcpItems,
  ...openSourceItems,
]
