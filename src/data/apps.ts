export type AppCategory = 'ios' | 'macos' | 'web'

export type AppAccent =
  | 'blue'
  | 'emerald'
  | 'amber'
  | 'indigo'
  | 'orange'
  | 'rose'
  | 'lime'
  | 'sky'

export type AppFeature = {
  title: string
  description: string
}

export type AppCatalogItem = {
  slug: string
  route: string
  name: string
  enName: string
  eyebrow: string
  tagline: string
  description: string
  category: AppCategory
  platforms: string[]
  accent: AppAccent
  icon:
    | 'key'
    | 'receipt'
    | 'car'
    | 'clock'
    | 'waveform'
    | 'target'
    | 'compass'
    | 'menubar'
    | 'languages'
    | 'wallet'
  featured?: boolean
  statusBadge?: string
  pricing: string
  privacyNote: string
  appStoreUrl?: string
  webUrl?: string
  macDownloadUrl?: string
  githubUrl?: string
  supportPath?: string
  privacyPath?: string
  termsPath?: string
  stack: string[]
  highlights: AppFeature[]
}

export const allApps: AppCatalogItem[] = [
  {
    slug: 'keybox',
    route: '/keybox',
    name: 'KeyBox 密钥盒',
    enName: 'KeyBox',
    eyebrow: 'LOCAL VAULT · AI AGENT SECURITY',
    tagline: '零云端明文的本地密码、2FA 验证器与 AI Agent 密钥保险库。',
    description:
      '专为苹果生态与 AI 时代打造的本地优先加密保险库：支持免插件系统 AutoFill 与 Passkeys、内置标准 2FA 动态码、Apple Wallet 银行卡、剪贴板雷达与 2 键极速录入，并通过本地 Broker + MCP 让 Claude Code / Cursor 零明文安全调用 API Key。',
    category: 'macos',
    platforms: ['macOS 14+', 'iOS 17+', 'CLI / MCP'],
    accent: 'blue',
    icon: 'key',
    featured: true,
    statusBadge: 'macOS + iOS',
    pricing: '免费 15 条 · Pro 终身 ¥68 / 年付 ¥28（7 天试用）',
    privacyNote:
      'AES-256-GCM 纯本地加密 + iCloud 端到端同步，零自有服务器、零遥测，支持通用 CSV 随时迁移。',
    appStoreUrl: 'https://apps.apple.com/app/id6846464778',
    macDownloadUrl: 'https://github.com/Talljack/keybox',
    githubUrl: 'https://github.com/Talljack/keybox',
    supportPath: '/keybox/support',
    privacyPath: '/keybox/privacy',
    termsPath: '/keybox/terms',
    stack: ['Swift 6', 'SwiftUI', 'CryptoKit', 'MCP / CLI'],
    highlights: [
      {
        title: 'AI Agent 零明文调用与域名绑定',
        description:
          '默认全隔离白名单；放行的 API Key 由本地 Broker 代为注入或拼头，自动拦截输出泄漏与非官方域名投毒。',
      },
      {
        title: '2 键极速录入 & 剪贴板雷达',
        description:
          '复制 API Key / .env / 2FA 时右上角轻提示一键入库，支持多行智能拆条与多账号防覆盖命名。',
      },
      {
        title: '系统级 AutoFill、Passkey 与 2FA',
        description:
          '无需浏览器插件即可在 Safari / Chrome 自动填充密码与通行密钥，内置 6 位 TOTP 实时倒计时。',
      },
      {
        title: '零锁定与跨端 E2EE 同步',
        description:
          'Mac ↔ iPhone 通过 iCloud 端到端加密同步，兼容 1Password / Chrome / Apple 密码 CSV 双向导入导出。',
      },
    ],
  },
  {
    slug: 'pino',
    route: '/pino',
    name: '拾票 Pino',
    enName: 'Pino',
    eyebrow: 'SMART BOOKKEEPING · RECEIPT OCR',
    tagline:
      '原生极简轻记账：快捷指令敲背截图秒记、端侧小票 OCR 与多币种复盘。',
    description:
      '为「讨厌繁琐记账」的人设计的原生 iOS 记账与小票归档应用。绑定操作按钮、轻点背面或控制中心，支付后截屏即可端侧 Apple Vision OCR 自动识别金额与商户，支持周期预算、多币种汇率换算、专属消费海报，并可与毛豆漫行联动同步用车账单。',
    category: 'ios',
    platforms: ['iOS 18+', 'iPadOS', 'Shortcuts'],
    accent: 'emerald',
    icon: 'receipt',
    featured: true,
    statusBadge: 'App Store',
    pricing: '基础记账免费 · Pino Pro 解锁 AI 识别与无限同步',
    privacyNote:
      '本地 SwiftData 存储 + 私有 iCloud 同步，支持免费完整 JSON 备份与通用 CSV 导出。',
    appStoreUrl: 'https://apps.apple.com/app/id6840207236',
    supportPath: '/pino/support',
    privacyPath: '/pino/privacy',
    termsPath: '/pino/terms',
    stack: ['Swift 6', 'SwiftUI', 'Vision OCR', 'CloudKit'],
    highlights: [
      {
        title: '敲背 / 操作按钮截图秒记',
        description:
          '内置签名 Apple 快捷指令，微信/支付宝/Apple Pay 付款后一键截图自动解析并入账。',
      },
      {
        title: 'AI 小票与账单智能识别',
        description:
          '端侧 Apple Vision OCR 结合轻量化 AI 语义归类，自动提取商户、币种、分类与标签。',
      },
      {
        title: '毛豆漫行用车账单联动',
        description:
          '充电、停车、高速费与洗车保养账单自动打上 #用车 标签，本地无缝同步到毛豆漫行。',
      },
      {
        title: '预算复盘与多币种汇率',
        description:
          '支持多币种自动换算、周期预算预警、月度收支复盘以及可分享的高颜值消费海报。',
      },
    ],
  },
  {
    slug: 'rove',
    route: '/rove',
    name: '毛豆漫行 RoveDrive',
    enName: 'RoveDrive',
    eyebrow: 'TESLA COMPANION · FOOTPRINT MAP',
    tagline:
      '纯原生特斯拉暗黑座舱伴侣：176 国点亮足迹、动态轨迹视频与能耗归因。',
    description:
      '用纯原生 SwiftUI 打造的特斯拉车主行程与能耗伴侣：自动记录每一段驾驶与充电，点亮全球 176 国足迹地图、一键生成 9:16 动态轨迹短视频，精准拆解停放掉电原因、代驾电子围栏看护，并支持谷电智能充与多国里程报税 PDF 导出。',
    category: 'ios',
    platforms: ['iOS', 'watchOS'],
    accent: 'amber',
    icon: 'car',
    featured: true,
    statusBadge: 'App Store',
    pricing: '免费体验 · Pro 解锁完整轨迹视频、能耗归因与报税导出',
    privacyNote: '车辆行程数据本地加密归档，支持私有 iCloud 同步与离线导出。',
    appStoreUrl: 'https://apps.apple.com/app/id6812572524',
    stack: ['SwiftUI', 'MapKit', 'watchOS', 'Fleet API'],
    highlights: [
      {
        title: '176 国点亮足迹 & 9:16 轨迹视频',
        description:
          '将每一次自驾行程变成可分享的足迹海报与 9:16 竖屏动态路线短视频。',
      },
      {
        title: '停放掉电逐项归因',
        description:
          '把哨兵模式、座舱过热保护、待机唤醒等停放耗电精确拆解到每一分钱。',
      },
      {
        title: '代驾电子围栏 & Apple Watch 控车',
        description:
          '开启代驾看护实时监控速度与路线范围，抬腕即可在 Apple Watch 上查看状态。',
      },
      {
        title: '谷电智能充 & 多国里程报税',
        description:
          '结合谷电电价计划自动充电预热，一键导出符合 IRS / HMRC / 人民币标准的里程报税单。',
      },
    ],
  },
  {
    slug: 'daytrace',
    route: '/daytrace',
    name: '日迹 Daytrace',
    enName: 'Daytrace',
    eyebrow: 'AUTOMATIC LIFE TIMELINE',
    tagline: '自动时间线与足迹地图：无感串联每日步数、Apple 健康与停留路线。',
    description:
      '不需要手动打卡的自动生活记录应用。日迹在后台低功耗串联你的每日行走轨迹、停留地点、Apple 健康步数/运动数据与每日复盘，让你随时回看「这一天去过哪、做了什么」。',
    category: 'ios',
    platforms: ['iOS', 'Apple Health'],
    accent: 'indigo',
    icon: 'clock',
    featured: true,
    statusBadge: 'App Store',
    pricing: '免费使用 · Pro 解锁年度足迹、无限历史与高级洞察',
    privacyNote:
      '位置与健康数据严格保留在本机与你的私有 iCloud，绝不上传第三方服务器。',
    appStoreUrl: 'https://apps.apple.com/app/id6840523622',
    supportPath: '/daytrace/support',
    privacyPath: '/daytrace/privacy',
    termsPath: '/daytrace/terms',
    stack: ['SwiftUI', 'CoreLocation', 'HealthKit', 'MapKit'],
    highlights: [
      {
        title: '全自动每日时间线',
        description:
          '无需手动签到，自动整理每天的出行路线、停留地点与时长分布。',
      },
      {
        title: 'Apple 健康数据融合',
        description:
          '将每日步数、活动能量、睡眠与运动记录统一呈现在同一条生活时间线上。',
      },
      {
        title: '城市足迹地图与回顾',
        description:
          '用高颜值地图回放你的日常通勤与旅行足迹，支持按日、月、年回看。',
      },
      {
        title: '本地隐私优先',
        description:
          '所有敏感轨迹均存储在本地设备与个人 iCloud，支持一键导出备份。',
      },
    ],
  },
  {
    slug: 'echo-learn',
    route: '/echo-learn',
    name: '回声英语 EchoWeave',
    enName: 'EchoWeave',
    eyebrow: 'SHADOWING & LISTENING',
    tagline: '沉浸式英语影子跟读与精听训练：逐句跟读、发音反馈与间隔复习。',
    description:
      '专为希望真正练出地道听力和口语的学习者打造的原生 iOS 英语精听跟读应用。支持精选语料逐句精听、循环影子跟读、实时发音反馈、语境查词与基于记忆曲线的生词复习。',
    category: 'ios',
    platforms: ['iOS'],
    accent: 'orange',
    icon: 'waveform',
    featured: true,
    statusBadge: 'App Store',
    pricing: '免费体验 · Pro 解锁全部语料与 AI 口语反馈',
    privacyNote: '学习记录与生词本本地存储并支持 iCloud 跨设备同步。',
    appStoreUrl: 'https://apps.apple.com/app/id6840533594',
    supportPath: '/echo-learn/support',
    privacyPath: '/echo-learn/privacy',
    termsPath: '/echo-learn/terms',
    stack: ['SwiftUI', 'AVFoundation', 'Speech', 'CloudKit'],
    highlights: [
      {
        title: '逐句精听与变速循环',
        description:
          '支持单句循环、自由变速与盲听/双语字幕切换，高效攻克连读与弱读。',
      },
      {
        title: '沉浸式影子跟读训练',
        description: '跟读录音对比原声节奏与重音，即时定位发音薄弱词。',
      },
      {
        title: '语境查词与间隔复习',
        description:
          '点词即看地道语境释义并加入复习队列，按遗忘曲线自动安排巩固。',
      },
      {
        title: '清爽无打扰学习流',
        description:
          '纯原生交互、支持离线音频缓存与锁屏播放，通勤碎片时间随时开口练。',
      },
    ],
  },
  {
    slug: 'youji',
    route: '/youji',
    name: '有续 Continuo',
    enName: 'Continuo',
    eyebrow: 'HABIT & RHYTHM TRACKER',
    tagline: '极简优雅的习惯与日常目标追踪，把长期坚持变成看得见的节奏。',
    description:
      '去掉焦虑感与复杂打卡负担的原生习惯追踪应用。用热力图、连续节奏与桌面小组件记录你的阅读、健身、写作与早睡习惯，让每天的一小步清晰可见。',
    category: 'ios',
    platforms: ['iOS', 'Widgets'],
    accent: 'rose',
    icon: 'target',
    statusBadge: 'App Store',
    pricing: '免费使用 · Pro 解锁无限习惯与高级统计',
    privacyNote: '纯本地与私有 iCloud 存储，无广告、无账号强制登录。',
    appStoreUrl: 'https://apps.apple.com/app/id6785554921',
    supportPath: '/youji/support',
    privacyPath: '/youji/privacy',
    termsPath: '/youji/terms',
    stack: ['SwiftUI', 'WidgetKit', 'SwiftData', 'iCloud'],
    highlights: [
      {
        title: '轻盈无压的每日打卡',
        description:
          '支持桌面小组件一键完成打卡，无需打开 App 也能保持每日节奏。',
      },
      {
        title: '可视化年度热力图',
        description: '用清晰的色块与趋势统计呈现长期积累，正反馈自然驱动坚持。',
      },
      {
        title: '灵活周期与容错机制',
        description:
          '支持每日、每周固定次数或自定义频次，不再因偶尔中断而挫败放弃。',
      },
      {
        title: '原生质感与隐私保护',
        description: '适配深浅色模式与 iCloud 同步，零广告打扰。',
      },
    ],
  },
  {
    slug: 'aimday',
    route: '/aimday',
    name: 'Aimday',
    enName: 'Aimday',
    eyebrow: 'GOAL EXECUTION SYSTEM',
    tagline: '把长期目标拆解为每日计划、专注番茄钟与复盘洞察的原生执行系统。',
    description:
      '专为把「想法」变成「每日推进」设计的原生 iPhone 目标管理系统。从年度/季度里程碑出发，自动生成每日聚焦清单，配合专注计时、轻量复盘与桌面小组件，让目标真正落地。',
    category: 'ios',
    platforms: ['iOS', 'Widgets'],
    accent: 'sky',
    icon: 'compass',
    statusBadge: 'iOS App',
    pricing: '免费体验 · Pro 解锁完整目标拆解与统计',
    privacyNote: '数据本地优先存储并支持 iCloud 私有同步。',
    supportPath: '/aimday/support',
    privacyPath: '/aimday/privacy',
    termsPath: '/aimday/terms',
    stack: ['SwiftUI', 'WidgetKit', 'Live Activities', 'SwiftData'],
    highlights: [
      {
        title: '长期目标 → 里程碑 → 每日行动',
        description:
          '把抽象的大目标拆解成可执行的阶段节点与每天 1~3 件核心推进项。',
      },
      {
        title: '内置专注会话计时',
        description:
          '直接针对某条任务启动专注时段，自动累计投入时长到对应目标。',
      },
      {
        title: '日/周复盘与进度洞察',
        description: '清晰看见每个目标的实际推进曲线，及时调整节奏与优先级。',
      },
      {
        title: '锁屏与桌面小组件',
        description: '把今日最重要的 1 个目标留在主屏幕，打开手机即刻聚焦。',
      },
    ],
  },
  {
    slug: 'menu-hub',
    route: '/menu-hub',
    name: 'Menu Hub',
    enName: 'Menu Hub',
    eyebrow: 'NATIVE macOS UTILITY',
    tagline: '原生 macOS 菜单栏管理器：用键盘秒搜、分组和唤起菜单栏图标。',
    description:
      '告别凌乱的 macOS 顶部菜单栏。Menu Hub 仅使用公开系统 API，不需要录屏权限、账号或云服务，用全局快捷键即可模糊搜索、分组整理并瞬间触发任意菜单栏应用。',
    category: 'macos',
    platforms: ['macOS 14+'],
    accent: 'amber',
    icon: 'menubar',
    statusBadge: 'Swift 6 · 10 种语言',
    pricing: '开源免费下载',
    privacyNote: '零录屏权限、零网络请求、100% 本地运行。',
    macDownloadUrl: 'https://github.com/Talljack/menu-hub/releases/latest',
    githubUrl: 'https://github.com/Talljack/menu-hub',
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 14+'],
    highlights: [
      {
        title: '零录屏权限，更安心',
        description:
          '仅依赖公开系统 API，彻底避免传统菜单栏工具索要屏幕录制权限的隐私顾虑。',
      },
      {
        title: '键盘模糊搜索秒唤起',
        description:
          '按下全局快捷键直接搜索并触发菜单栏项目，告别在刘海屏附近盲点。',
      },
      {
        title: '自定义分组与清爽隐藏',
        description: '把低频图标收纳进分组，保持 macOS 顶部菜单栏始终整洁。',
      },
      {
        title: '支持 10 种语言与原生性能',
        description: '纯 Swift 6 编写，常驻内存极低，开箱适配浅色与深色模式。',
      },
    ],
  },
  {
    slug: 'echotype',
    route: '/echotype',
    name: 'EchoType',
    enName: 'EchoType',
    eyebrow: 'AI × LANGUAGE LEARNING',
    tagline: '把文章、视频与音频变成听、说、读、写一体的 AI 英语练习平台。',
    description:
      '开源获得 200+ GitHub Stars 的多模态英语学习工具。导入任意英文文章、YouTube 视频或播客音频，自动生成打字听写、跟读发音评分、AI 导师纠错与 CEFR 分级间隔复习，提供 Web 版与 Tauri 轻量桌面端。',
    category: 'web',
    platforms: ['Web', 'macOS', 'Windows'],
    accent: 'lime',
    icon: 'languages',
    featured: true,
    statusBadge: '200+ GitHub Stars',
    pricing: 'Web 免费体验 · 开源可自部署',
    privacyNote: '支持本地浏览器存储与自托管部署，数据完全可控。',
    webUrl: 'https://echo-type.app',
    macDownloadUrl: 'https://github.com/Talljack/echo-type/releases/latest',
    githubUrl: 'https://github.com/Talljack/echo-type',
    supportPath: '/echotype/support',
    privacyPath: '/echotype/privacy',
    stack: ['Next.js', 'Tauri', 'AI SDK', 'Supabase'],
    highlights: [
      {
        title: '任意语料一键变练习',
        description:
          '支持导入文章、视频字幕与音频，自动切分成适合精听和打字训练的句子。',
      },
      {
        title: '听、说、读、写四维闭环',
        description:
          '结合盲听打字、跟读发音评分与改写练习，真正把输入转化成输出。',
      },
      {
        title: 'AI 导师实时纠错与 CEFR 分级',
        description:
          '按 CEFR 难度标记核心表达，AI 导师即时解释语法与地道替换。',
      },
      {
        title: 'Web + Tauri 轻量桌面端',
        description:
          '既可打开浏览器即用，也能下载轻量 macOS / Windows 桌面端离线专注练习。',
      },
    ],
  },
  {
    slug: 'where-my-money',
    route: '/where-my-money',
    name: 'WhereMyMoney',
    enName: 'WhereMyMoney',
    eyebrow: 'SUBSCRIPTION INTELLIGENCE',
    tagline: '多币种订阅管理、续费提醒、年度账单分析与 AI 财务助手。',
    description:
      '帮你看清每一笔周期性 SaaS、流媒体与云服务开销。集中管理所有订阅服务的扣款周期、多币种汇率换算、到期前提醒与年度消费报告，内置 AI 财务助手给出降本优化建议。',
    category: 'web',
    platforms: ['Web SaaS'],
    accent: 'sky',
    icon: 'wallet',
    statusBadge: 'Web App · Open Source',
    pricing: '在线免费体验 · 社区版开源',
    privacyNote: '账单数据隔离存储，支持随时导出与自托管。',
    webUrl: 'https://my-subscriptions.vercel.app',
    githubUrl: 'https://github.com/Talljack/subscription-manage-community',
    stack: ['Next.js', 'PostgreSQL', 'Stripe', 'AI Assistant'],
    highlights: [
      {
        title: '全局订阅日历与续费预警',
        description:
          '提前提醒即将扣款的年付/月付订阅，不再为忘记取消的试用期白白扣费。',
      },
      {
        title: '多币种自动换算与分类统计',
        description:
          '美元、人民币、欧元、日元订阅自动按实时汇率汇总，一眼看清月度固定支出。',
      },
      {
        title: '可视化年度支出报告',
        description:
          '按分类、周期与趋势多维度展示订阅结构，快速找出高开销重复工具。',
      },
      {
        title: 'AI 财务助手建议',
        description:
          '基于你的订阅清单自动识别重叠服务并提出更省钱的套餐组合建议。',
      },
    ],
  },
]

export function getAppBySlug(slug: string): AppCatalogItem | undefined {
  return allApps.find(app => app.slug === slug)
}
