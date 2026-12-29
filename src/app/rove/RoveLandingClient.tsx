'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/LocaleProvider'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6812572524'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6812572524'

const FEATURES = [
  {
    icon: '🔑',
    badgeZh: '永久免费',
    badgeEn: 'Free Forever',
    zhTitle: 'iPhone & Watch 离线蓝牙钥匙',
    enTitle: 'Offline iPhone & Watch BLE Key',
    zhDesc:
      '地下车库无信号、出门不带手机也能本地加密直发车端，300ms 内开锁/前备箱/充电口；支持读取 19 把车端钥匙白名单与后台靠近重连。',
    enDesc:
      'Direct local BLE commands under 300ms with zero signal or iPhone nearby. Manage up to 19 vehicle keys and auto-reconnect as you walk up.',
  },
  {
    icon: '✨',
    badgeZh: 'v1.2 新增',
    badgeEn: 'New in v1.2',
    zhTitle: '全数据 AI 副驾 & 26 类安全动作',
    enTitle: 'Data-Grounded AI Copilot',
    zhDesc:
      '打通行程、充电、停放、账本与维保全部数据，支持原生语音提问、票据 OCR 记账，以及二次确认后执行的 26 类控车与设置动作。',
    enDesc:
      'Reads your drives, charges, drain logs, and expenses. Ask by voice, scan receipts via OCR, and trigger 26 confirmed vehicle actions.',
  },
  {
    icon: '🚗',
    badgeZh: '免费多车',
    badgeEn: 'Free Multi-Car',
    zhTitle: '多车靠近自动切车 & 双车小组件',
    enTitle: 'BLE Auto-Switch & Dual Widget',
    zhDesc:
      '家庭多台特斯拉免费自由切换，走近哪台按蓝牙信号自动切车；配有车库总览、双车同屏 4×2 小组件、灵动岛与控制中心直控。',
    enDesc:
      'Free multi-Tesla switching with BLE proximity auto-switch, Garage Overview, dual-vehicle 4×2 Home widgets, Live Activities, and Control Center.',
  },
  {
    icon: '🌍',
    zhTitle: '全球 176 国 + 中国 34 省点亮足迹',
    enTitle: '176-Country Lit Footprint',
    zhDesc:
      '自动点亮走过的中国 34 省与全球 176 个国家/地区，3 款杂志风海报一键分享朋友圈与小红书，自动遮蔽家庭隐私地址。',
    enDesc:
      'Automatically lights up visited provinces and 176 countries with 3 editorial poster themes and privacy-masked home coordinates.',
  },
  {
    icon: '🎬',
    zhTitle: '8 秒 9:16 动态轨迹短视频',
    enTitle: '9:16 Animated Route Video',
    zhDesc:
      '原生硬件编码导出竖屏 H.264 MP4，实时跳动车速、电量、里程与电耗 HUD 仪表盘，支持生成可分享的网页版轨迹页。',
    enDesc:
      'Native H.264 vertical MP4 videos with glowing routes and live speed, SOC, and efficiency HUD, plus shareable web route pages.',
  },
  {
    icon: '🔋',
    zhTitle: '停放掉电四维归因到毛',
    enTitle: 'Phantom Drain Breakdown',
    zhDesc:
      '把地库掉电拆解为哨兵、座舱温控、低温锁电与待机唤醒四项，按你填的家充峰谷电价精确核算每次停车的实际电费。',
    enDesc:
      'Separates Sentry, cabin climate, cold lock, and standby wake loss—priced accurately against your home peak/off-peak tariff.',
  },
  {
    icon: '🛡️',
    zhTitle: '代驾与修车电子围栏看护',
    enTitle: 'Valet & Service Watch Guard',
    zhDesc:
      '洗车贴膜、4S 维修或借车出游时一键划定电子围栏与限速阈值，异常驶离或超速即时告警，全程留存行程证据。',
    enDesc:
      'One-tap geofence and speed-limit alerts whenever your car is at a wash, wrap shop, or service center.',
  },
  {
    icon: '⚡',
    zhTitle: '谷电智能充 + 工作日座舱预热',
    enTitle: 'Smart Off-Peak & Pre-Heat',
    zhDesc:
      '自动读取峰谷家充电价，一键生成夜间谷电自动充电与工作日出发前座舱预热（支持目标温度、座椅加热与自动停止）。',
    enDesc:
      'Reads your off-peak tariff automatically and schedules overnight charging plus weekday climate preconditioning with seat heaters.',
  },
  {
    icon: '🧾',
    zhTitle: '16 币种用车账本 & 报税迁移',
    enTitle: '16-Currency Ledger & Tax PDF',
    zhDesc:
      '支持 16 种货币记录充电、保险、订阅与维保，配证件年检提醒；内置中/美 IRS/英 HMRC/澳 ATO/加 CRA 报税导出与 Tessie/TeslaMate CSV 导入。',
    enDesc:
      'Track charging, insurance, subscriptions & maintenance in 16 currencies, export IRS/HMRC/ATO/CRA PDFs, and import Tessie/TeslaMate CSVs.',
  },
]

const COMPARE_ROWS = [
  [
    'iPhone + Apple Watch 免费独立离线蓝牙钥匙',
    'Free standalone iPhone & Apple Watch offline BLE key',
    '✓ 免费 / Free',
    '付费 / Paid',
    '✗',
  ],
  [
    '全数据 AI 副驾 + 原生语音 + 26 类确认控车动作',
    'Data-grounded AI Copilot + voice + 26 safe actions',
    '✓ (Free 3/天 · Pro 30/天)',
    '✗',
    '✗',
  ],
  [
    '多车免费切换 + BLE 靠近自动切车 + 双车小组件',
    'Free multi-car + BLE auto-switch + dual-car widget',
    '✓',
    '按车加价 / Extra',
    '手动 / Manual',
  ],
  [
    '高德 GCJ-02 + Google 双引擎导航直达车机',
    'Dual AMap (China GCJ-02) + Google Maps dispatch',
    '✓',
    '✗',
    '✗',
  ],
  [
    '全球 176 国足迹海报 + 9:16 动态轨迹短视频',
    '176-country lit footprint & 9:16 route videos',
    '✓',
    '✗',
    '✗',
  ],
  [
    '停放掉电四维归因 + 代驾围栏 + 多国报税 PDF',
    'Phantom drain, Valet Guard & multi-country tax PDF',
    '✓',
    '部分 / Partial',
    '✗',
  ],
  [
    '零运维开箱即用 + Tessie / TeslaMate CSV 迁移',
    'Zero self-hosting + 1-tap Tessie / TeslaMate CSV import',
    '✓',
    '✓',
    '✗ (Docker/VPS)',
  ],
  [
    '订阅价格（含 7 天免费试用）',
    'Subscription pricing (7-day free trial)',
    '¥18/月 · ¥128/年 ($4.99/mo)',
    '$14.99/mo · $149.99/yr',
    '自建服务器费用',
  ],
] as const

const FREE_ITEMS_ZH = [
  'iPhone + Apple Watch 独立离线蓝牙钥匙（地库无网 <300ms）',
  '车端 19 把钥匙白名单读取、备注与后台靠近重连',
  '多车自由切换、走近自动切车与基础远程控车',
  '9 款特斯拉原厂车漆、自定义车辆照片智能抠图与桌面小组件',
  'AI 副驾每日 3 次免费额度（本地票据 OCR 识票 0 消耗）',
  '16 币种基础用车账本、证件提醒与官方 Fleet Telemetry 实时状态',
]

const FREE_ITEMS_EN = [
  'Standalone iPhone & Apple Watch offline BLE keys (<300ms, no signal needed)',
  'Read & label all 19 vehicle whitelist keys + background proximity reconnect',
  'Multi-Tesla switching, BLE proximity auto-switch & core remote controls',
  'All 9 factory Tesla paints, custom photo cutout & Home Screen widgets',
  'AI Copilot 3 free queries/day (on-device Vision OCR receipts use 0 quota)',
  '16-currency expense log, document reminders & official Fleet Telemetry status',
]

const PRO_ITEMS_ZH = [
  'AI 副驾额度升级至每日 30 次（全数据诊断 + 26 类安全动作执行）',
  '停放掉电四维归因账单（哨兵 / 温控 / 低温锁电 / 唤醒精确到毛）',
  '全球 176 国 + 中国 34 省点亮足迹海报与 8 秒 9:16 动态轨迹视频',
  '全车聚合月度 / 年度行程能耗分析、电池衰减与 FSD 统计',
  '代驾电子围栏看护、谷电智能自动充与工作日出发座舱预热',
  '中/美 IRS/英 HMRC/澳 ATO/加 CRA 报税 PDF/CSV 导出与 Tessie/TeslaMate 导入',
]

const PRO_ITEMS_EN = [
  'AI Copilot boosted to 30 queries/day with full data context & 26 safe actions',
  '4-way phantom drain breakdown priced to the cent against your tariff',
  '176-country lit footprint posters & 8s 9:16 animated H.264 route videos',
  'All-vehicles Monthly/Yearly analytics, battery health & FSD driving stats',
  'Valet geofence guard, smart off-peak charging & weekday cabin pre-heat',
  'IRS/HMRC/ATO/CRA tax PDF & CSV exports + Tessie/TeslaMate CSV migration',
]

export default function RoveLandingClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const isZh = lang === 'zh'
  const appStoreUrl = isZh ? APP_STORE_URL_CN : APP_STORE_URL_US

  return (
    <div
      className='mx-4 sm:mx-6 xl:mx-auto max-w-6xl min-h-screen text-slate-100 rounded-3xl my-6 overflow-hidden border border-white/10'
      style={{
        background:
          'radial-gradient(900px 460px at 50% -6%, rgba(46,216,163,0.16), transparent 60%), linear-gradient(180deg, #060A11 0%, #09101C 52%, #05080F 100%)',
      }}
    >
      {/* Top Bar */}
      <div className='max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-2 border-b border-white/10'>
        <div className='flex items-center gap-2.5 sm:gap-3 font-bold text-base sm:text-lg tracking-tight min-w-0'>
          <Link
            href='/tools'
            className='shrink-0 whitespace-nowrap text-xs font-medium text-slate-400 hover:text-white transition mr-0.5 sm:mr-1'
          >
            <span className='hidden sm:inline'>
              {isZh ? '← 全部应用与工具' : '← All Apps & Tools'}
            </span>
            <span className='sm:hidden'>{isZh ? '← 工具' : '← Tools'}</span>
          </Link>
          <span
            className='w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-xl grid place-items-center text-slate-950 font-black text-xs sm:text-sm'
            style={{ background: 'linear-gradient(135deg, #2ED8A3, #0EA5E9)' }}
          >
            R
          </span>
          <span className='truncate'>
            {isZh ? '毛豆漫行' : 'RoveDrive'}
            <span className='hidden sm:inline'>
              {isZh ? ' · RoveDrive' : ''}
            </span>
          </span>
        </div>
        <div className='flex items-center gap-2 sm:gap-3 shrink-0'>
          <button
            type='button'
            onClick={() => setLang(isZh ? 'en' : 'zh')}
            className='px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition whitespace-nowrap'
          >
            {isZh ? 'EN' : '中文'}
          </button>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold bg-white text-slate-950 hover:opacity-90 transition whitespace-nowrap'
          >
            {isZh ? '免费下载' : 'Download'}
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className='max-w-5xl mx-auto px-6 pt-14 pb-12 text-center'>
        <div className='inline-flex items-center justify-center px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-emerald-300 bg-emerald-400/15 border border-emerald-400/30 mb-6 max-w-full'>
          {isZh
            ? 'v1.2.0 · 免费离线蓝牙钥匙 + AI 副驾 · Pro 7 天试用'
            : 'v1.2.0 · Free Offline BLE Key + AI Copilot · 7-Day Trial'}
        </div>
        <h1 className='text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto mb-5'>
          {isZh ? (
            <>
              特斯拉<span className='text-emerald-400'>暗黑座舱</span>
              与离线蓝牙钥匙
            </>
          ) : (
            <>
              <span className='text-emerald-400'>Dark-Cockpit</span> Companion &
              Offline BLE Key for Tesla
            </>
          )}
        </h1>
        <p className='text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8'>
          {isZh
            ? '纯原生 Swift 6 打造，支持 iPhone 与 Apple Watch。地库无信号也能 300ms 离线解锁，内置全数据 AI 副驾与 26 类安全动作，还有多车自动切车、176 国足迹海报、停放掉电归因与 16 币种报税账本。'
            : 'Built natively in Swift 6 for iPhone & Apple Watch. Unlock offline under 300ms via standalone BLE keys, ask your data-grounded AI Copilot across 26 confirmed actions, switch multiple Teslas automatically, and break down phantom drain to the cent.'}
        </p>
        <div className='flex flex-wrap justify-center gap-3 mb-10'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='px-7 py-3.5 rounded-full font-bold text-sm bg-white text-slate-950 shadow-lg hover:-translate-y-0.5 transition'
          >
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
          </a>
          <a
            href='#pricing'
            className='px-6 py-3.5 rounded-full font-semibold text-sm bg-emerald-400/15 text-emerald-200 border border-emerald-400/30 hover:bg-emerald-400/20 transition'
          >
            {isZh ? '查看免费与 Pro 定价' : 'Free vs Pro Pricing'}
          </a>
          <a
            href='#rove-compare'
            className='px-6 py-3.5 rounded-full font-semibold text-sm bg-white/5 text-white border border-white/15 hover:border-white/30 transition'
          >
            {isZh ? '对比 Tessie / TeslaMate' : 'Compare vs Tessie & TeslaMate'}
          </a>
        </div>

        {/* Key Proof Strip */}
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-12 text-left'>
          {[
            {
              value: '<300ms',
              zhLabel: 'iPhone & Watch 离线蓝牙解锁',
              enLabel: 'Offline iPhone & Watch BLE unlock',
            },
            {
              value: '26 类',
              enValue: '26',
              zhLabel: 'AI 副驾二次确认控车动作',
              enLabel: 'Confirmed AI Copilot actions',
            },
            {
              value: '176 国',
              enValue: '176',
              zhLabel: '自动点亮全球与 34 省足迹',
              enLabel: 'Countries + 34 provinces lit',
            },
            {
              value: '1/3 价',
              enValue: '1/3 Cost',
              zhLabel: '不到 Tessie 三分之一订阅价',
              enLabel: 'Less than 1/3 the price of Tessie',
            },
          ].map(stat => (
            <div
              key={stat.enLabel}
              className='rounded-2xl px-4 py-3.5 bg-white/[0.04] border border-white/10'
            >
              <div className='text-lg sm:text-xl font-extrabold text-emerald-400 tracking-tight'>
                {isZh ? stat.value : (stat.enValue ?? stat.value)}
              </div>
              <div className='text-xs text-slate-400 mt-0.5 leading-snug'>
                {isZh ? stat.zhLabel : stat.enLabel}
              </div>
            </div>
          ))}
        </div>

        {/* Showcase */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
          {[
            {
              file: '01-footprint-world.png',
              zhAlt: '全球 176 国点亮足迹地图',
              enAlt: 'Global Lit Footprint Map',
            },
            {
              file: '03-phantom-drain.png',
              zhAlt: '停放掉电四维归因',
              enAlt: 'Phantom Drain Attribution',
            },
            {
              file: '06-tax-export.png',
              zhAlt: '多国里程报税导出',
              enAlt: 'Mileage & Tax Export',
            },
          ].map(shot => {
            const src = isZh ? `/rove/${shot.file}` : `/rove/en/${shot.file}`
            return (
              <div
                key={shot.file}
                className='rounded-3xl p-2.5 bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition'
              >
                <Image
                  src={src}
                  alt={isZh ? shot.zhAlt : shot.enAlt}
                  width={1290}
                  height={2796}
                  sizes='(min-width: 1024px) 320px, (min-width: 768px) 31vw, 90vw'
                  className='w-full h-auto rounded-2xl block'
                  priority
                />
              </div>
            )
          })}
        </div>
      </section>

      {/* Feature Grid */}
      <section className='max-w-5xl mx-auto px-6 py-12'>
        <div className='text-center max-w-2xl mx-auto mb-10'>
          <h2 className='text-2xl sm:text-3xl font-extrabold mb-2'>
            {isZh ? '懂车主的每一个真实场景' : 'Crafted for Every Tesla Moment'}
          </h2>
          <p className='text-slate-400 text-sm sm:text-base'>
            {isZh
              ? '凡是 Tesla 官方 App 自带的控车、离线蓝牙钥匙与多车切换全部免费；Pro 专注深度分析、高定分享与自动化。'
              : 'Everything the official Tesla app includes—plus offline BLE keys and multi-car switching—stays free. Pro powers deep analytics, exports, and automations.'}
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {FEATURES.map(f => (
            <div
              key={f.enTitle}
              className='rounded-2xl p-6 bg-white/[0.04] border border-white/10 flex flex-col'
            >
              <div className='flex items-center justify-between gap-2 mb-4'>
                <div className='w-10 h-10 rounded-xl grid place-items-center text-lg bg-emerald-400/15 border border-emerald-400/25'>
                  {f.icon}
                </div>
                {f.badgeZh && (
                  <span className='px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-400/15 text-emerald-300 border border-emerald-400/25'>
                    {isZh ? f.badgeZh : f.badgeEn}
                  </span>
                )}
              </div>
              <h3 className='font-bold text-base mb-1.5'>
                {isZh ? f.zhTitle : f.enTitle}
              </h3>
              <p className='text-slate-400 text-sm leading-relaxed'>
                {isZh ? f.zhDesc : f.enDesc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing: Free vs Pro */}
      <section id='pricing' className='max-w-5xl mx-auto px-6 py-12'>
        <div className='text-center max-w-2xl mx-auto mb-9'>
          <h2 className='text-2xl sm:text-3xl font-extrabold mb-2'>
            {isZh ? '透明定价：基础够用，Pro 更省心' : 'Simple, Honest Pricing'}
          </h2>
          <p className='text-slate-400 text-sm sm:text-base'>
            {isZh
              ? '所有 Pro 订阅均含 7 天 0 元免费试用，可在 iPhone 订阅设置中随时取消。'
              : 'Every Pro plan starts with a 7-day free trial via the App Store. Cancel anytime.'}
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {/* Free Tier */}
          <div className='rounded-3xl p-7 bg-white/[0.03] border border-white/10 flex flex-col justify-between'>
            <div>
              <div className='flex items-center justify-between gap-2 mb-3'>
                <span className='text-sm font-bold uppercase tracking-wider text-slate-300'>
                  {isZh ? '免费版 · Free' : 'Free'}
                </span>
                <span className='px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200'>
                  {isZh ? '永久免费' : 'Free Forever'}
                </span>
              </div>
              <div className='text-3xl font-extrabold mb-1'>
                {isZh ? '¥0' : '$0'}
              </div>
              <p className='text-xs text-slate-400 mb-6'>
                {isZh
                  ? '无需绑定支付方式，安装即可用蓝牙钥匙与日常记录'
                  : 'No credit card required. Start with offline BLE keys right away.'}
              </p>
              <ul className='space-y-2.5 text-sm text-slate-300'>
                {(isZh ? FREE_ITEMS_ZH : FREE_ITEMS_EN).map(item => (
                  <li key={item} className='flex items-start gap-2.5'>
                    <span className='text-emerald-400 font-bold mt-0.5'>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-7 block text-center px-6 py-3 rounded-full font-semibold text-sm bg-white/10 text-white hover:bg-white/15 border border-white/15 transition'
            >
              {isZh ? '免费下载体验' : 'Download Free'}
            </a>
          </div>

          {/* Pro Tier */}
          <div className='rounded-3xl p-7 bg-gradient-to-br from-emerald-400/[0.12] to-sky-400/[0.06] border border-emerald-400/35 flex flex-col justify-between'>
            <div>
              <div className='flex items-center justify-between gap-2 mb-3'>
                <span className='text-sm font-bold uppercase tracking-wider text-emerald-300'>
                  Rove Pro
                </span>
                <span className='px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-400/20 text-emerald-200 border border-emerald-400/30'>
                  {isZh ? '含 7 天免费试用' : '7-Day Free Trial'}
                </span>
              </div>
              <div className='flex items-baseline gap-2.5 mb-1 flex-wrap'>
                <span className='text-3xl font-extrabold text-white'>
                  {isZh ? '¥128 / 年' : '$39.99 / yr'}
                </span>
                <span className='text-sm text-slate-300'>
                  {isZh ? '或 ¥18 / 月' : 'or $4.99 / mo'}
                </span>
              </div>
              <p className='text-xs text-emerald-200/80 mb-6'>
                {isZh
                  ? '折合 ¥10.6/月 · 覆盖全家多台特斯拉，无需按车重复付费'
                  : '~$3.33/mo billed annually · Covers all Teslas in your garage'}
              </p>
              <ul className='space-y-2.5 text-sm text-slate-200'>
                {(isZh ? PRO_ITEMS_ZH : PRO_ITEMS_EN).map(item => (
                  <li key={item} className='flex items-start gap-2.5'>
                    <span className='text-emerald-400 font-bold mt-0.5'>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-7 block text-center px-6 py-3 rounded-full font-bold text-sm bg-white text-slate-950 hover:opacity-90 transition'
            >
              {isZh ? '开启 7 天 Pro 免费试用' : 'Start 7-Day Free Trial'}
            </a>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id='rove-compare' className='max-w-5xl mx-auto px-6 py-12'>
        <div className='text-center max-w-2xl mx-auto mb-8'>
          <h2 className='text-2xl sm:text-3xl font-extrabold mb-2'>
            {isZh
              ? '为什么车主选择毛豆漫行？'
              : 'Why Tesla Owners Switch to RoveDrive'}
          </h2>
          <p className='text-slate-400 text-sm'>
            {isZh
              ? '无需折腾服务器，纯原生 iOS + Watch 体验，同时兼顾中国高德导航与全球用车场景。'
              : 'Zero self-hosting headaches. Pure native Swift 6 craft with 1-tap CSV migration.'}
          </p>
        </div>
        <div className='rounded-2xl bg-white/[0.03] border border-white/10 overflow-x-auto'>
          <table className='w-full text-left text-sm min-w-[600px]'>
            <thead>
              <tr className='border-b border-white/10 text-slate-400 text-xs uppercase'>
                <th className='py-3.5 px-4'>{isZh ? '能力对比' : 'Feature'}</th>
                <th className='py-3.5 px-4 bg-emerald-400/10 text-white font-bold'>
                  {isZh ? '毛豆漫行' : 'RoveDrive'}
                </th>
                <th className='py-3.5 px-4'>Tessie</th>
                <th className='py-3.5 px-4'>TeslaMate</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(([zh, en, rove, tessie, tm]) => (
                <tr
                  key={en}
                  className='border-b border-white/5 last:border-b-0'
                >
                  <td className='py-3.5 px-4 text-slate-200'>
                    {isZh ? zh : en}
                  </td>
                  <td className='py-3.5 px-4 bg-emerald-400/10 text-emerald-400 font-bold'>
                    {rove}
                  </td>
                  <td className='py-3.5 px-4 text-slate-400'>{tessie}</td>
                  <td className='py-3.5 px-4 text-slate-500'>{tm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Privacy & Honest Note + Bottom CTA */}
      <section className='max-w-5xl mx-auto px-6 pt-6 pb-16'>
        <div className='rounded-3xl p-8 text-center bg-gradient-to-br from-emerald-400/15 to-sky-400/10 border border-emerald-400/30'>
          <h2 className='text-xl sm:text-2xl font-extrabold mb-2'>
            {isZh
              ? '官方 Tesla Fleet API 授权 · 数据完全归你所有'
              : 'Official Tesla Fleet API · Your Data Stays Yours'}
          </h2>
          <p className='text-slate-300 text-sm max-w-2xl mx-auto mb-3'>
            {isZh
              ? '采用 Tesla 官方 OAuth 2.0 与端到端虚拟车钥匙签名，绝不保存你的 Tesla 账号密码；蓝牙、定位与语音权限均按需开启，随时可一键导出或清空历史记录。'
              : 'Powered by official Tesla OAuth 2.0 and end-to-end virtual key signing. We never see your Tesla password, permissions are requested only when used, and you can export or wipe your history anytime.'}
          </p>
          <p className='text-slate-400 text-xs max-w-xl mx-auto mb-6'>
            {isZh
              ? '诚实说明：受 Tesla 车端安全机制要求，iPhone 与 Apple Watch 首次配对离线蓝牙钥匙时，需携带实体卡片钥匙在车内中控台刷卡确认一次。'
              : 'Honest note: per Tesla vehicle security requirements, first-time BLE key pairing on iPhone or Apple Watch requires tapping your physical key card once inside the car.'}
          </p>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-block px-7 py-3 rounded-full font-bold text-sm bg-white text-slate-950 hover:opacity-90 transition'
          >
            {isZh
              ? '立即免费下载 · 开启 7 天 Pro 试用'
              : 'Download Free · 7-Day Pro Trial'}
          </a>
        </div>
      </section>
    </div>
  )
}
