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
    | 'clipboard'
    | 'droplets'
    | 'blocks'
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
  /** Real product screenshots under /public/<slug>/ (first one is shown full width). */
  screenshots?: AppScreenshot[]
  /** Renders a pricing section with id="buy" (target of in-app "Buy" links). */
  purchase?: AppPurchase
}

export type AppScreenshot = {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}

export type AppPurchase = {
  priceLabel: string
  points: string[]
  note?: string
  ctaLabel?: string
  ctaUrl?: string
  /** Optional self-service claim link (e.g. Afdian order claim page). */
  claimUrl?: string
  claimLabel?: string
  /** Optional external checkout URL (e.g. Afdian for WeChat/Alipay). */
  externalBuyUrl?: string
  externalBuyLabel?: string
  /** Stripe Checkout endpoint; renders one buy button per option (e.g. CNY and USD). */
  checkout?: {
    endpoint: string
    options: { currency: string; label: string }[]
  }
}

export const allApps: AppCatalogItem[] = [
  {
    slug: 'keybox',
    route: '/keybox',
    name: 'KeyBox',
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
    statusBadge: 'macOS & iOS 已发布',
    pricing: '免费 15 条 · Pro 终身 ¥68 / 年付 ¥28（7 天试用）',
    privacyNote:
      'AES-256-GCM 纯本地加密 + iCloud 端到端同步，零自有服务器、零遥测，支持通用 CSV 随时迁移。',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6846464778',
    macDownloadUrl: '/downloads/keybox/KeyBox-0.7.0-macOS.dmg',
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
    slug: 'snappaste',
    route: '/snappaste',
    name: '闪贴',
    enName: 'SnapPaste',
    eyebrow: 'NATIVE MACOS CLIPBOARD · AI STAMP · MCP & CLI',
    tagline:
      '6.1MB 纯原生 Swift 6 剪贴板：AI 截图自带徕卡标、⌥V 搜图里的字，内置 sp CLI 与本地 MCP 直连 AI Agent。',
    description:
      '专为每天复制代码、链接和 AI 截图的 Mac 用户打造：按 ⌥V 弹出底部卡片货架，支持 Paste Stack 顺序粘贴栈与 ⇧⏎ 纯文本直贴；截图后台自动跑端侧 Vision OCR，搜报错关键字秒出图；在 T3 Code、Cursor、Claude 及 19 款终端 AI CLI 截图自动加模型与思考档位底栏（⌘E 秒切原图）；内置 sp 命令行 TUI 与本地 MCP Server，一行 sp setup 让 Claude Code / Cursor / Antigravity / Codex 直接读取剪贴板与看图。已通过 Apple 官方公证，中英双语，100% 本地隐私。',
    category: 'macos',
    platforms: ['macOS 14+', 'Apple Silicon + Intel', '中英双语'],
    accent: 'indigo',
    icon: 'clipboard',
    featured: true,
    statusBadge: 'v1.2 · macOS',
    pricing:
      '30 条以内全功能永久免费 · Pro ¥68 / $9.99 一次买断（2 台 Mac，无订阅）',
    privacyNote:
      '已通过 Apple 官方公证，历史只存本机（0700/0600），零遥测、零云同步；自动跳过 1Password、Bitwarden、KeyBox 等密码管理器，本地 MCP 开关可随时关闭。',
    macDownloadUrl: '/downloads/snappaste/SnapPaste-1.2.0-macOS.dmg',
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'Vision OCR', 'MCP / CLI'],
    highlights: [
      {
        title: '内置 sp CLI 与本地 MCP Server',
        description:
          '自带交互式终端 TUI（sp）与零依赖本地 Stdio MCP（sp mcp），执行 sp setup 一键接入 Claude Code、Cursor、Antigravity 与 Codex，支持检索 OCR 与原生多模态看图。',
      },
      {
        title: 'AI 截图徕卡印章（支持手动补盖）',
        description:
          '在 T3 Code、Cursor、Orca、Paseo、Claude 及 19 款终端 AI CLI 截图自动追加模型与思考档位底栏，不联网、不裁切原图，⌘E 秒切无损原图，灯箱内可随时手动补盖或修改。',
      },
      {
        title: '截图后台 Vision OCR 搜字',
        description:
          '新截图入库后后台端侧自动提取中英文文字并建索引，按 ⌥V 直接搜报错信息、验证码或代码关键词即可命中对应截图。',
      },
      {
        title: '⌥V 货架 + Paste Stack 粘贴栈',
        description:
          '← → 选择、⏎ 直贴、⇧⏎ 无格式纯文本直贴、⌘1–⌘9 秒贴；开启粘贴栈后连续复制的内容按顺序逐条贴出，填表整理极快。',
      },
    ],
    screenshots: [
      {
        src: '/snappaste/hero-promo.png',
        alt: '闪贴 v1.2：AI 截图自带徕卡标、⌥V 搜图里的字，内置 sp CLI 与本地 MCP',
        caption: '闪贴 v1.2 · AI 截图徕卡印章 + ⌥V 底部卡片货架 + sp CLI / MCP',
        width: 1600,
        height: 900,
      },
      {
        src: '/snappaste/ai-stamp-example.png',
        alt: '底部追加了模型与思考档位信息的代码截图',
        caption: 'AI 印章只追加底栏，不改原图像素，⌘E 随时切原图',
        width: 1400,
        height: 880,
      },
      {
        src: '/snappaste/main-window.png',
        alt: '主窗口：左侧记录列表，右侧带模型印章的截图预览',
        caption: '主窗口 · 全文/OCR 搜图、筛选与预览',
        width: 1864,
        height: 1360,
      },
      {
        src: '/snappaste/settings-privacy.png',
        alt: '隐私设置：密码管理器防护、自定义忽略应用与历史上限',
        caption: '隐私防护、自定义 AI 工具与中英双语设置',
        width: 1612,
        height: 1278,
      },
    ],
    purchase: {
      priceLabel: '¥68 / $9.99 永久买断',
      points: [
        '历史上限可选 50 / 100 / 200 条（免费版 30 条全功能不限时）',
        '一次买断，告别年费订阅，最多激活 2 台 Mac（支持停用换机）',
        '仅首次激活联网，之后永久离线可用 · 支持 14 天无理由退款',
      ],
      note: '免费版不限时间、包含全部核心功能（AI 印章、OCR 搜图、Paste Stack、sp CLI & 本地 MCP），仅限制保留最近 30 条。银行卡 / Apple Pay 付款后自动弹出激活码并发邮箱；微信 / 支付宝通过爱发电购买后可凭订单号自助领码。',
      claimLabel: '爱发电订单自助领码 →',
      claimUrl: '/snappaste/success',
      ctaLabel: '邮件联系',
      ctaUrl: 'mailto:support@talljack.com?subject=SnapPaste%20Pro',
      externalBuyUrl: process.env.NEXT_PUBLIC_SNAPPASTE_AFDIAN_URL || undefined,
      externalBuyLabel: '微信 / 支付宝（爱发电）· ¥68',
      checkout: {
        endpoint: '/api/snappaste/checkout',
        options: [
          { currency: 'cny', label: '银行卡 / Apple Pay · ¥68' },
          { currency: 'usd', label: 'Buy in USD · $9.99' },
        ],
      },
    },
  },
  {
    slug: 'risesip',
    route: '/risesip',
    name: '小歇',
    enName: 'StandSip',
    eyebrow: 'ANTI-SEDENTARY · APPLE WATCH HAPTICS',
    tagline:
      '专为久坐办公打造的 Apple Watch 腕间防久坐与喝水节律伴侣，手机亮屏手腕依然震动。',
    description:
      '专为程序员与久坐办公人群设计的原生 iOS & watchOS 健康节律应用。自由组合「坐 60 分钟走动 5 分钟」「每小时喝水」与腕间震动次数，开启仅手表震动后手机亮屏也不会截胡提醒；接入 Apple 健康步数与站立自动顺延倒计时，提供全天心率与 HRV 恢复节律、5 种内置节律模式、表盘小组件以及 6 款高清无水印打卡海报。',
    category: 'ios',
    platforms: ['iOS 18+', 'watchOS 10+', 'Widgets'],
    accent: 'orange',
    icon: 'droplets',
    featured: true,
    statusBadge: 'App Store 审核中',
    pricing: '免费下载 · 小歇 Pro ¥18 / $2.99 一次买断（含家人共享，无订阅）',
    privacyNote:
      '100% 本机运行，零账号、零服务器、零追踪；仅按需读取/写入 Apple 健康站立、步数、心率与喝水数据，支持免费完整 JSON 备份。',
    supportPath: '/risesip/support',
    privacyPath: '/risesip/privacy',
    stack: ['Swift 6', 'SwiftUI', 'HealthKit', 'WatchKit'],
    highlights: [
      {
        title: '手机亮屏，手腕照样强震',
        description:
          '开启「仅手表震动」后由 Apple Watch 独立排程，看手机写代码时系统通知不再拦截手腕提醒，次数与时长自由组合。',
      },
      {
        title: 'Apple 健康联动自动顺延',
        description:
          '本地读取步数与站立增量，刚走动 50 步或站立满 1 分钟自动顺延下一次久坐提醒，绝不刚坐下又弹提醒。',
      },
      {
        title: '5 种内置节律与全天心率曲线',
        description:
          '内置办公、高频补水、备孕舒缓、护腰与深度专注 5 种模式，搭配可滑动心率曲线、静息基线与 4 秒误触撤回。',
      },
      {
        title: '一次买断，零订阅含家人共享',
        description:
          '免费版含核心防久坐与喝水提醒及永久免费 JSON 备份；Pro 一次买断解锁无限规则、30 天热力图、6 款无水印海报与 CSV 导出。',
      },
    ],
    screenshots: [
      {
        src: '/risesip/hero-bento.png',
        alt: '小歇主界面、Apple Watch 腕间震动提醒与健康节律总览',
        caption: '小歇 · 手机亮屏手腕照震 + 走满 50 步自动顺延 + 灵动岛计时',
        width: 2400,
        height: 1350,
      },
      {
        src: '/risesip/multi-screen-showcase.png',
        alt: '小歇暖纸浅色、深岩暗黑、心率趋势图与海报工作室界面',
        caption: '暖纸浅色 × 深岩暗黑 · 全天心率曲线与 6 款无水印打卡海报',
        width: 2400,
        height: 1350,
      },
    ],
  },
  {
    slug: 'pino',
    route: '/pino',
    name: '拾票',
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
    statusBadge: 'App Store 审核中',
    pricing: '基础记账免费 · 拾票 Pro 解锁 AI 识别与无限同步',
    privacyNote:
      '本地 SwiftData 存储 + 私有 iCloud 同步，支持免费完整 JSON 备份与通用 CSV 导出。',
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
    name: '毛豆漫行',
    enName: 'RoveDrive',
    eyebrow: 'TESLA COMPANION · OFFLINE BLE KEY & AI COPILOT',
    tagline:
      '原生特斯拉暗黑座舱伴侣：免费 iPhone / Apple Watch 离线蓝牙钥匙、AI 副驾与 176 国足迹。',
    description:
      '纯原生 Swift 6 打造的特斯拉伴侣 App。iPhone 与 Apple Watch 独立离线蓝牙钥匙、19 把车端钥匙管理与多车切换永久免费，地库无信号也能 300ms 内直接解锁；内置接入全部行程、充电与账本数据的 AI 副驾（支持语音、票据 OCR 与 26 类确认控车动作），并提供 176 国点亮足迹海报、9:16 轨迹短视频、停放掉电归因、代驾电子围栏、谷电智能充与 16 币种用车账本报税导出。',
    category: 'ios',
    platforms: ['iOS 18+', 'watchOS'],
    accent: 'amber',
    icon: 'car',
    featured: true,
    statusBadge: 'v1.2 · App Store',
    pricing:
      '离线蓝牙钥匙、多车切换与基础控车免费 · Pro 国区 ¥18/月（¥128/年），海外 $4.99/月（$39.99/年），含 7 天免费试用',
    privacyNote:
      '使用官方 Tesla OAuth 2.0 与虚拟车钥匙签名，绝不保存账号密码；仅按需申请蓝牙（离线控车）、定位（找车与靠近切车）与语音权限，历史记录可随时导出或清空。',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6812572524',
    stack: ['Swift 6', 'SwiftUI', 'CoreBluetooth', 'Fleet Telemetry'],
    highlights: [
      {
        title: 'iPhone + Apple Watch 免费离线蓝牙钥匙',
        description:
          '地库零信号也能本地加密直发车端，300ms 内解锁、开前备箱与充电口，并支持 19 把车端钥匙白名单管理。',
      },
      {
        title: '全数据 AI 副驾 & 26 类安全动作',
        description:
          '打通行程、充电、停放与账本数据，支持原生语音输入、票据 OCR 记账与确认后执行的 26 类控车动作。',
      },
      {
        title: '多车自动切车 & 176 国足迹短视频',
        description:
          '多车家庭走近自动切车，配双车同屏小组件；自动点亮中国 34 省与全球 176 国足迹，一键导出 9:16 动态路线视频。',
      },
      {
        title: '停放掉电归因 & 16 币种报税账本',
        description:
          '拆解哨兵、温控、低温锁电与唤醒掉电到毛；支持谷电自动充、代驾围栏与 IRS / HMRC / 人民币里程报税 PDF 导出。',
      },
    ],
  },
  {
    slug: 'daymark',
    route: '/daymark',
    name: '日迹',
    enName: 'DayMark',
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
    appStoreUrl: 'https://apps.apple.com/cn/app/id6840523622',
    supportPath: '/daymark/support',
    privacyPath: '/daymark/privacy',
    termsPath: '/daymark/terms',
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
    name: '回声英语',
    enName: 'EchoWeave',
    eyebrow: 'LISTENING · AI SPEAKING · 514K OFFLINE DICT',
    tagline:
      '原生英语听说读写精练应用：6 位 AI 语音陪练、51.4 万离线词典、60 套真实情景课与 1,851 句盲打库。',
    description:
      '专为已有基础、想真正突破听力与开口瓶颈的学习者打造的 Apple 原生英语应用（支持 iPhone、iPad、Mac 与 Apple Watch）。把逐句盲听、句内听写、6 位 HD 音色 AI 免提口语对练、51.4 万离线快查词典、Apple Podcasts 播客订阅与间隔复习放进一套克制无广告的学习流。',
    category: 'ios',
    platforms: ['iOS', 'iPadOS', 'macOS', 'watchOS'],
    accent: 'indigo',
    icon: 'waveform',
    featured: true,
    statusBadge: 'v1.5 · App Store',
    pricing:
      '免费下载（21 套情景课、14 套盲打词包、51.4 万离线词典）· Pro ¥15/月（首 3 月 ¥12）或 ¥68/年（7 天试用）',
    privacyNote:
      '学习记录、词库与个人素材本地存储并支持私有 iCloud 同步；麦克风与本机语音识别仅在跟读和口语对练时按需请求，无广告。',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6840533594',
    supportPath: '/echo-learn/support',
    privacyPath: '/echo-learn/privacy',
    termsPath: '/echo-learn/terms',
    stack: ['Swift 6', 'SwiftUI', 'AVFoundation', 'WatchKit'],
    highlights: [
      {
        title: 'AI 口语教练 & 6 款 HD 音色',
        description:
          '6 位真人感陪练角色自动匹配美英神经音色，支持全屏免提 Auto-VAD 对练、目标表达任务与逐词复述纠错。',
      },
      {
        title: '51.4 万离线词典 & 双语翻译',
        description:
          '欧路式极速离线查词、原义优先中文释义，搭配多风格 AI 双语长句翻译与遗忘曲线生词复习。',
      },
      {
        title: '精听盲打 & Apple Podcasts',
        description:
          '逐句循环变速、句内下划线盲听填空、1,851 句盲打词库，内置 39 档精选播客与 Apple Podcasts 实时搜索。',
      },
      {
        title: 'iPhone / iPad / Mac / Watch',
        description:
          '通勤迷你播放器、灵动岛与 Apple Watch 离线歌词精听，Mac/iPad 宽屏侧栏加键盘快捷键，iCloud 私有同步。',
      },
    ],
  },
  {
    slug: 'youji',
    route: '/youji',
    name: '有续',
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
    appStoreUrl: 'https://apps.apple.com/cn/app/id6785554921',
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
    slug: 'skill-market',
    route: '/skill-market',
    name: 'SkillMarket',
    enName: 'SkillMarket',
    eyebrow: 'AI AGENT SKILLS · REMOTE HTTP MCP',
    tagline:
      '开源 AI Agent Skills 技能市场与零安装 Remote HTTP MCP，在线检索、预览并批量安装 226 个精选技能。',
    description:
      '把标准的 skills/<slug>/SKILL.md Git 仓库变成免数据库运行的双语技能市场与无状态 Remote Streamable HTTP MCP 服务。覆盖 12 大工程与设计分类、226 个精选技能，支持 ⌘K 秒搜、4 大场景组合包批量安装、页内预览附属 references/scripts 文件，以及一行命令接入 Claude Code、Codex、Cursor、OpenCode 与 Antigravity 按需拉取技能，避免撑爆本地上下文。',
    category: 'web',
    platforms: ['Web', 'Remote MCP', 'MIT 开源'],
    accent: 'emerald',
    icon: 'blocks',
    featured: true,
    statusBadge: 'Live · 226 Skills',
    pricing: '免费在线使用 · MIT 开源可一键部署到 Vercel',
    privacyNote:
      '公开检索与只读 Remote MCP 无需登录、无数据库存储；社区投稿走 GitHub PR 审核，自部署数据完全可控。',
    webUrl: 'https://skills.indiehackers.cv',
    githubUrl: 'https://github.com/Talljack/skill-market',
    stack: ['Next.js 16', 'Streamable HTTP MCP', 'GitHub API', 'Tailwind CSS'],
    highlights: [
      {
        title: '零安装 Remote Streamable HTTP MCP',
        description:
          '一行命令直连 /api/mcp，让 Claude Code、Cursor 与 Codex 按需搜索并加载 SKILL.md 与附属脚本，不占本地上下文。',
      },
      {
        title: '226 个精选技能与 12 大分类',
        description:
          '支持 ⌘K 秒搜、Hot 热度榜、站长精选与全量中文精炼简介，快速定位对应工程与设计场景的技能。',
      },
      {
        title: '组合包与多选批量安装',
        description:
          '内置 4 大高频场景组合包与卡片多选悬浮栏，一条 npx skills add 命令批量装齐所需技能及附属文件。',
      },
      {
        title: '页内源码预览与每日 AI 雷达',
        description:
          '详情页直接切换查看 SKILL.md、references 与 scripts；每日 GitHub Action + DeepSeek 自动挖掘热门 Skill 与 MCP。',
      },
    ],
    screenshots: [
      {
        src: '/skill-market/hero-dark.png',
        alt: 'SkillMarket 暗色首页：⌘K 秒搜、Hot 热度榜与站长精选推荐',
        caption: 'SkillMarket 首页 · 226 个精选技能、Hot 热度榜与 ⌘K 秒搜',
        width: 1440,
        height: 900,
      },
      {
        src: '/skill-market/skill-detail-dark.png',
        alt: 'SkillMarket 技能详情页：一键安装命令与页内附属文件预览',
        caption: '技能详情页 · 一键安装命令、MCP 直连与页内附属文件预览',
        width: 1440,
        height: 900,
      },
      {
        src: '/skill-market/hero-light.png',
        alt: 'SkillMarket 浅色主题首页',
        caption: '明暗双主题与中英双语切换',
        width: 1440,
        height: 900,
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
      '开源获得 350+ GitHub Stars 的多模态英语学习工具。导入任意英文文章、YouTube 视频或播客音频，自动生成打字听写、跟读发音评分、AI 导师纠错与 CEFR 分级间隔复习，提供 Web 版与 Tauri 轻量桌面端。',
    category: 'web',
    platforms: ['Web', 'macOS', 'Windows'],
    accent: 'lime',
    icon: 'languages',
    featured: true,
    statusBadge: '350+ GitHub Stars',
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
    slug: 'indiehackers',
    route: '/indiehackers',
    name: 'IndieHackers.cv',
    enName: 'IndieHackers.cv',
    eyebrow: 'PROOF-OF-WORK BENTO CV',
    tagline: '独立开发者的工作量证明 Bento 简历、MRR 验证与创始人实战拆解库。',
    description:
      '专为独立开发者打造的中英双语 Proof-of-Work Bento 主页平台：支持专属短链（indiehackers.cv/你的名字）、Stripe 只读验证真实 MRR、GitHub 活跃度同步、一键生成 Build-in-Public 动态海报，并持续拆解全球盈利独立开发者的增长路径与工具箱。',
    category: 'web',
    platforms: ['Web', 'Bilingual EN/中文'],
    accent: 'sky',
    icon: 'compass',
    featured: true,
    statusBadge: 'Live · indiehackers.cv',
    pricing: '免费创建 Bento 简历 · Pro 解锁定制域名与高级洞察',
    privacyNote: 'Stripe 验证仅使用只读 Restricted Key，绝不触碰资金权限。',
    webUrl: 'https://indiehackers.cv',
    stack: ['Next.js', 'Supabase', 'Stripe', 'next/og'],
    highlights: [
      {
        title: '专属短链 Bento 工作量证明主页',
        description:
          '提供 Minimal Light、Warm Paper、Terminal Dark 等多套高质感主题，集中展示你的全部产品与成绩。',
      },
      {
        title: 'Stripe 真实 MRR & GitHub 活跃验证',
        description:
          '通过只读 Stripe Key 与 GitHub API 自动同步可验证的收入徽章与开源提交记录。',
      },
      {
        title: '动态 OG / 社交分享海报与徽章',
        description:
          '自动生成 1200×630 X/社交卡片与可嵌入网站的防篡改 SVG 信任徽章，方便 Build in Public。',
      },
      {
        title: '双语独立开发者案例与增长手册',
        description:
          '持续拆解 Pieter Levels、Marc Lou 等盈利独立开发者的冷启动、SEO 与变现路径。',
      },
    ],
  },
]

export function getAppBySlug(slug: string): AppCatalogItem | undefined {
  return allApps.find(app => app.slug === slug)
}
