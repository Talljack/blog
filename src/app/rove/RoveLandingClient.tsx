'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const APP_STORE_URL_CN = 'https://apps.apple.com/cn/app/id6812572524'
const APP_STORE_URL_US = 'https://apps.apple.com/us/app/id6812572524'

const FEATURES = [
  {
    icon: '🌍',
    zhTitle: '全球 176 国点亮足迹',
    enTitle: '176-Country Lit Footprint',
    zhDesc:
      '自动点亮走过的中国 34 省与全球国家/地区，3 款杂志风海报一键分享朋友圈与小红书。',
    enDesc:
      'Automatically lights up visited provinces and 176 countries with 3 magazine-ready poster themes.',
  },
  {
    icon: '🎬',
    zhTitle: '8 秒 9:16 轨迹短视频',
    enTitle: '9:16 Animated Route Video',
    zhDesc:
      '原生硬件编码导出竖屏 H.264 MP4，实时跳动车速、电量、里程与电耗仪表盘。',
    enDesc:
      'Native H.264 vertical MP4 videos with glowing routes and live speed, SOC, and efficiency HUD.',
  },
  {
    icon: '🔋',
    zhTitle: '停放掉电归因到分',
    enTitle: 'Phantom Drain Breakdown',
    zhDesc:
      '把地库掉电拆解为哨兵、座舱温控、低温锁电与待机唤醒，结合家充电价精确核算电费。',
    enDesc:
      'Separates Sentry, cabin climate, cold lock, and standby wake loss—priced against your home tariff.',
  },
  {
    icon: '🛡️',
    zhTitle: '代驾与修车电子看护',
    enTitle: 'Valet & Service Watch Guard',
    zhDesc:
      '洗车贴膜、4S 维修或借车出游时一键划定电子围栏与限速阈值，异常驶离即时告警。',
    enDesc:
      'One-tap geofence and speed-limit alerts whenever your car is at a wash, wrap shop, or service center.',
  },
  {
    icon: '⚡',
    zhTitle: '谷电智能充 + 出发预热',
    enTitle: 'Smart Off-Peak & Pre-Heat',
    zhDesc:
      '自动读取峰谷家充电价，一键生成夜间谷电自动充与工作日出发前 15 分钟座舱预热。',
    enDesc:
      'Reads your off-peak tariff automatically and creates scheduled charging + weekday climate rules in one tap.',
  },
  {
    icon: '🧾',
    zhTitle: '多国里程报税 & 一键迁移',
    enTitle: 'Tax PDF & CSV Migration',
    zhDesc:
      '内置中/美 IRS/英 HMRC/澳 ATO/加 CRA 费率导出 PDF/CSV；支持 Tessie/TeslaMate 历史 CSV 导入。',
    enDesc:
      'Export IRS, HMRC, ATO & CRA PDF/CSV reports, and import historical CSV logs from Tessie or TeslaMate.',
  },
]

const COMPARE_ROWS = [
  [
    '零运维开箱即用（无需自建服务器）',
    'Zero self-hosting required',
    '✓',
    '✓',
    '✗ (Docker/VPS)',
  ],
  [
    '全球 176 国 + 中国 34 省点亮足迹海报',
    '176-country lit footprint & posters',
    '✓',
    '✗',
    '✗',
  ],
  [
    '9:16 竖屏动态轨迹短视频导出',
    '9:16 animated H.264 route videos',
    '✓',
    '✗',
    '✗',
  ],
  [
    '高德 + Google 双引擎导航直达车机',
    'Dual AMap (CN) + Google Maps routing',
    '✓',
    '✗',
    '✗',
  ],
  [
    '停放掉电归因 + 代驾看护 + 报税 PDF',
    'Phantom drain, Valet Guard & Tax PDF',
    '✓',
    '部分 / Partial',
    '✗',
  ],
  [
    'Apple Watch 8 项控车 + StandBy 表盘',
    '8-action Apple Watch + StandBy Dial',
    '✓',
    '✓',
    '✗',
  ],
  [
    '支持 Tessie / TeslaMate / TeslaFi CSV 迁移',
    '1-tap Tessie / TeslaMate CSV import',
    '✓',
    '✓',
    '✗',
  ],
] as const

export default function RoveLandingClient() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh')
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
        <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-400/15 border border-emerald-400/30 mb-6'>
          {isZh
            ? '✨ 1.1.0 焕新上线 · Pro 享 7 天免费试用'
            : '✨ New in v1.1 · 7-Day Free Trial on Pro'}
        </div>
        <h1 className='text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto mb-5'>
          {isZh ? (
            <>
              为特斯拉打造的<span className='text-emerald-400'>暗黑座舱</span>
              伴侣
            </>
          ) : (
            <>
              The <span className='text-emerald-400'>Dark-Cockpit</span>{' '}
              Companion for Tesla
            </>
          )}
        </h1>
        <p className='text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8'>
          {isZh
            ? '纯原生 SwiftUI 打造。自动点亮全球 176 国足迹海报、导出 9:16 动态轨迹短视频、精确归因每一分钱停放掉电，还有谷电智能充电、代驾电子围栏与多国报税导出。'
            : 'Built natively in SwiftUI for iPhone & Apple Watch. Light up 176 countries, export 9:16 animated route videos, break down phantom drain to the cent, and automate off-peak charging.'}
        </p>
        <div className='flex flex-wrap justify-center gap-3 mb-12'>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='px-7 py-3.5 rounded-full font-bold text-sm bg-white text-slate-950 shadow-lg hover:-translate-y-0.5 transition'
          >
            {isZh ? 'App Store 免费下载' : 'Download on the App Store'}
          </a>
          <a
            href='#rove-compare'
            className='px-6 py-3.5 rounded-full font-semibold text-sm bg-white/5 text-white border border-white/15 hover:border-white/30 transition'
          >
            {isZh ? '对比 Tessie / TeslaMate' : 'Compare vs Tessie & TeslaMate'}
          </a>
        </div>

        {/* Showcase */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
          {[
            {
              src: '/rove/01-footprint-world.png',
              alt: 'Global Lit Footprint Map',
            },
            {
              src: '/rove/03-phantom-drain.png',
              alt: 'Phantom Drain Attribution',
            },
            { src: '/rove/06-tax-export.png', alt: 'Mileage & Tax Export' },
          ].map(shot => (
            <div
              key={shot.src}
              className='rounded-3xl p-2.5 bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition'
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1290}
                height={2796}
                sizes='(min-width: 1024px) 320px, (min-width: 768px) 31vw, 90vw'
                className='w-full h-auto rounded-2xl block'
                priority
              />
            </div>
          ))}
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
              ? '日常行程记录与基础控车永久免费；Pro 解锁深度分析、高定分享与自动化。'
              : 'Core daily tracking & controls stay free forever. Pro unlocks deep analytics, editorial exports, and automations.'}
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {FEATURES.map(f => (
            <div
              key={f.enTitle}
              className='rounded-2xl p-6 bg-white/[0.04] border border-white/10'
            >
              <div className='w-10 h-10 rounded-xl grid place-items-center text-lg bg-emerald-400/15 border border-emerald-400/25 mb-4'>
                {f.icon}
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
              ? '无需折腾服务器，纯原生 iOS + Watch 体验，同时兼顾中国与全球用车场景。'
              : 'Zero self-hosting headaches. Pure native SwiftUI craft with seamless migration.'}
          </p>
        </div>
        <div className='rounded-2xl bg-white/[0.03] border border-white/10 overflow-x-auto'>
          <table className='w-full text-left text-sm min-w-[560px]'>
            <thead>
              <tr className='border-b border-white/10 text-slate-400 text-xs uppercase'>
                <th className='py-3.5 px-4'>{isZh ? '能力对比' : 'Feature'}</th>
                <th className='py-3.5 px-4 bg-emerald-400/10 text-white font-bold'>
                  {isZh ? '毛豆漫行 RoveDrive' : 'RoveDrive'}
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

      {/* Privacy & Bottom CTA */}
      <section className='max-w-5xl mx-auto px-6 pt-6 pb-16'>
        <div className='rounded-3xl p-8 text-center bg-gradient-to-br from-emerald-400/15 to-sky-400/10 border border-emerald-400/30'>
          <h2 className='text-xl sm:text-2xl font-extrabold mb-2'>
            {isZh
              ? '官方 Tesla Fleet API 授权 · 数据完全归你所有'
              : 'Official Tesla Fleet API · Your Data Stays Yours'}
          </h2>
          <p className='text-slate-300 text-sm max-w-xl mx-auto mb-6'>
            {isZh
              ? '采用 Tesla 官方 OAuth 2.0 与端到端虚拟车钥匙签名，绝不保存你的 Tesla 账号密码；随时可一键导出或清空历史记录。'
              : 'Powered by official Tesla OAuth 2.0 and virtual key signing. We never see your Tesla password, and you can export or wipe your history anytime.'}
          </p>
          <a
            href={appStoreUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-block px-7 py-3 rounded-full font-bold text-sm bg-white text-slate-950 hover:opacity-90 transition'
          >
            {isZh ? '立即免费体验 7 天 Pro' : 'Start Your 7-Day Free Trial'}
          </a>
        </div>
      </section>
    </div>
  )
}
