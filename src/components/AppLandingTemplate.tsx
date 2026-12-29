'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  ArrowUpRight,
  Blocks,
  Car,
  Check,
  ClipboardList,
  Clock,
  Compass,
  Download,
  Droplets,
  Github,
  Globe,
  KeyRound,
  Languages,
  Mail,
  PanelTop,
  Receipt,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
  AudioWaveform,
} from 'lucide-react'
import { allApps, type AppAccent, type AppCatalogItem } from '@/data/apps'
import { getLocalizedApp } from '@/data/appsEn'
import CheckoutButton from '@/components/CheckoutButton'
import { useLocale } from '@/components/LocaleProvider'

const accentBadgeClasses: Record<AppAccent, string> = {
  blue: 'bg-blue-500/15 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
  emerald:
    'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
  amber:
    'bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
  indigo:
    'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300',
  orange:
    'bg-orange-500/15 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300',
  rose: 'bg-rose-500/15 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300',
  lime: 'bg-lime-300 text-stone-950',
  sky: 'bg-sky-500/15 text-sky-800 dark:bg-sky-400/15 dark:text-sky-300',
}

const iconBgClasses: Record<AppAccent, string> = {
  blue: 'bg-blue-600 text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-stone-950',
  indigo: 'bg-indigo-600 text-white',
  orange: 'bg-orange-500 text-white',
  rose: 'bg-rose-600 text-white',
  lime: 'bg-lime-300 text-stone-950',
  sky: 'bg-sky-500 text-white',
}

export function AppGlyph({
  icon,
  className = 'h-5 w-5',
}: {
  icon: AppCatalogItem['icon']
  className?: string
}) {
  switch (icon) {
    case 'key':
      return <KeyRound aria-hidden='true' className={className} />
    case 'receipt':
      return <Receipt aria-hidden='true' className={className} />
    case 'car':
      return <Car aria-hidden='true' className={className} />
    case 'clock':
      return <Clock aria-hidden='true' className={className} />
    case 'waveform':
      return <AudioWaveform aria-hidden='true' className={className} />
    case 'target':
      return <Target aria-hidden='true' className={className} />
    case 'compass':
      return <Compass aria-hidden='true' className={className} />
    case 'menubar':
      return <PanelTop aria-hidden='true' className={className} />
    case 'languages':
      return <Languages aria-hidden='true' className={className} />
    case 'wallet':
      return <Wallet aria-hidden='true' className={className} />
    case 'clipboard':
      return <ClipboardList aria-hidden='true' className={className} />
    case 'droplets':
      return <Droplets aria-hidden='true' className={className} />
    case 'blocks':
      return <Blocks aria-hidden='true' className={className} />
  }
}

export function AppIconTile({
  app,
  size = 'md',
}: {
  app: AppCatalogItem
  size?: 'sm' | 'md' | 'lg'
}) {
  const boxClass =
    size === 'lg'
      ? 'h-14 w-14 rounded-2xl'
      : size === 'sm'
        ? 'h-9 w-9 rounded-xl'
        : 'h-11 w-11 rounded-xl'
  const glyphClass =
    size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center shadow-sm ${boxClass} ${iconBgClasses[app.accent]}`}
    >
      <AppGlyph icon={app.icon} className={glyphClass} />
    </span>
  )
}

export default function AppLandingTemplate({
  app: rawApp,
}: {
  app: AppCatalogItem
}) {
  const { locale, isZh } = useLocale()
  const app = getLocalizedApp(rawApp, locale)
  const otherApps = allApps
    .filter(item => item.slug !== rawApp.slug)
    .slice(0, 4)
    .map(item => getLocalizedApp(item, locale))

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    operatingSystem: app.platforms.join(', '),
    description: app.description,
    url: `https://talljack.me${app.route}`,
    ...(app.appStoreUrl ? { downloadUrl: app.appStoreUrl } : {}),
    ...(!app.appStoreUrl && app.macDownloadUrl
      ? {
          downloadUrl: app.macDownloadUrl.startsWith('http')
            ? app.macDownloadUrl
            : `https://talljack.me${app.macDownloadUrl}`,
        }
      : {}),
    ...(app.screenshots?.length
      ? { screenshot: `https://talljack.me${app.screenshots[0].src}` }
      : {}),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  }

  return (
    <div className='mx-auto max-w-5xl px-6 pb-24 sm:px-8'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <div className='pt-4 pb-8'>
        <Link
          href='/tools'
          className='inline-flex items-center gap-1.5 text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'
        >
          <ArrowLeft aria-hidden='true' className='h-4 w-4' />
          {isZh ? '返回全部应用与工具' : 'All Apps & Tools'}
        </Link>
      </div>

      {/* Hero */}
      <section className='rounded-2xl border border-stone-200/80 bg-white p-7 shadow-[0_12px_40px_rgba(28,25,23,0.06)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none sm:p-10'>
        <div className='flex flex-wrap items-center gap-4'>
          <AppIconTile app={app} size='lg' />
          <div>
            <div className='flex flex-wrap items-center gap-2'>
              <span
                className={`code-font rounded px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] ${accentBadgeClasses[app.accent]}`}
              >
                {app.eyebrow}
              </span>
              {app.platforms.map(p => (
                <span
                  key={p}
                  className='code-font rounded border border-stone-200 px-2 py-0.5 text-[10px] text-stone-600 dark:border-white/10 dark:text-stone-300'
                >
                  {p}
                </span>
              ))}
            </div>
            <h1 className='heading-font mt-2 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
              {app.name}
            </h1>
          </div>
        </div>

        <p className='mt-6 max-w-3xl text-lg font-medium leading-8 text-stone-800 dark:text-stone-200'>
          {app.tagline}
        </p>
        <p className='mt-3 max-w-3xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          {app.description}
        </p>

        {/* Download & Action Buttons */}
        <div className='mt-8 flex flex-wrap items-center gap-3'>
          {app.appStoreUrl && (
            <a
              href={app.appStoreUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:bg-stone-800 active:scale-95 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
            >
              <Download aria-hidden='true' className='h-4 w-4' />
              {isZh ? 'App Store 下载' : 'Download on App Store'}
              <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
            </a>
          )}

          {app.webUrl && (
            <a
              href={app.webUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-11 items-center gap-2 rounded-xl bg-lime-300 px-5 py-2.5 text-sm font-semibold text-stone-950 transition-transform duration-200 hover:bg-lime-200 active:scale-95'
            >
              <Globe aria-hidden='true' className='h-4 w-4' />
              {isZh ? '立即在线体验' : 'Try Online'}
              <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
            </a>
          )}

          {app.macDownloadUrl && (
            <a
              href={app.macDownloadUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-5 py-2.5 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-100 dark:hover:bg-white/[0.12]'
            >
              <Download aria-hidden='true' className='h-4 w-4' />
              {isZh ? '下载桌面版' : 'Download for Mac'}
              <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
            </a>
          )}

          {app.githubUrl && (
            <a
              href={app.githubUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 dark:border-white/15 dark:text-stone-300 dark:hover:text-white'
            >
              <Github aria-hidden='true' className='h-4 w-4' />
              {isZh ? 'GitHub 源码' : 'GitHub Source'}
            </a>
          )}

          {!app.appStoreUrl && !app.webUrl && !app.macDownloadUrl && (
            <Link
              href={app.supportPath || '/about'}
              className='inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white dark:bg-lime-300 dark:text-stone-950'
            >
              {isZh ? '了解获取方式与支持' : 'Get Access & Support'}
              <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
            </Link>
          )}
        </div>

        <div className='mt-7 grid gap-3 border-t border-stone-200/70 pt-6 text-xs text-stone-600 dark:border-white/10 dark:text-stone-300 sm:grid-cols-2'>
          <div className='flex items-start gap-2'>
            <Sparkles
              aria-hidden='true'
              className='mt-0.5 h-4 w-4 shrink-0 text-amber-500'
            />
            <span>{app.pricing}</span>
          </div>
          <div className='flex items-start gap-2'>
            <ShieldCheck
              aria-hidden='true'
              className='mt-0.5 h-4 w-4 shrink-0 text-emerald-500'
            />
            <span>{app.privacyNote}</span>
          </div>
        </div>
      </section>

      {/* Real Screenshots */}
      {app.screenshots && app.screenshots.length > 0 && (
        <section className='mt-14'>
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            SCREENSHOTS
          </p>
          <h2 className='heading-font mt-2 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
            {isZh ? '真实界面' : 'Screenshots'}
          </h2>
          <div className='mt-6 grid gap-4 sm:grid-cols-2'>
            {app.screenshots.map((shot, idx) => (
              <figure
                key={shot.src}
                className={`overflow-hidden rounded-xl border border-stone-200/80 bg-stone-50/70 p-3 dark:border-white/10 dark:bg-white/[0.03] ${
                  idx === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes={
                    idx === 0
                      ? '(min-width: 1024px) 960px, 100vw'
                      : '(min-width: 1024px) 480px, 100vw'
                  }
                  className='h-auto w-full rounded-lg'
                  priority={idx === 0}
                />
                {shot.caption && (
                  <figcaption className='mt-2 text-center text-xs text-stone-500 dark:text-stone-400'>
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Core Highlights */}
      <section className='mt-14'>
        <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          CORE FEATURES
        </p>
        <h2 className='heading-font mt-2 text-2xl font-semibold text-stone-950 dark:text-stone-100'>
          {isZh ? '核心特性' : 'Core Features'}
        </h2>

        <div className='mt-6 grid gap-4 sm:grid-cols-2'>
          {app.highlights.map((feature, idx) => (
            <div
              key={feature.title}
              className='rounded-xl border border-stone-200/80 bg-stone-50/70 p-6 dark:border-white/10 dark:bg-white/[0.03]'
            >
              <span className='code-font text-[11px] text-stone-400'>
                0{idx + 1}
              </span>
              <h3 className='mt-2 text-lg font-semibold text-stone-950 dark:text-stone-100'>
                {feature.title}
              </h3>
              <p className='mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300'>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Purchase (anchor target for in-app "Buy" links: /<slug>#buy) */}
      {app.purchase && (
        <section
          id='buy'
          className='mt-12 scroll-mt-24 rounded-2xl border border-stone-200/80 bg-white p-7 dark:border-white/10 dark:bg-white/[0.04] sm:p-8'
        >
          <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
            PRICING
          </p>
          <div className='mt-2 flex flex-wrap items-end justify-between gap-4'>
            <h2 className='heading-font text-2xl font-semibold text-stone-950 dark:text-stone-100'>
              {app.name} Pro · {app.purchase.priceLabel}
            </h2>
            {app.purchase.checkout ? (
              <div className='flex flex-wrap items-start gap-3'>
                {app.purchase.externalBuyUrl && (
                  <a
                    href={app.purchase.externalBuyUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:bg-stone-800 active:scale-95 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                  >
                    {app.purchase.externalBuyLabel || '微信 / 支付宝购买'}
                    <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
                  </a>
                )}
                {app.purchase.checkout.options.map((opt, idx, all) => (
                  <CheckoutButton
                    key={opt.currency}
                    endpoint={app.purchase?.checkout?.endpoint ?? ''}
                    currency={opt.currency}
                    label={opt.label}
                    variant={
                      !app.purchase?.externalBuyUrl &&
                      (idx === 0 || all.length === 1)
                        ? 'primary'
                        : 'secondary'
                    }
                  />
                ))}
              </div>
            ) : (
              app.purchase.ctaUrl && (
                <a
                  href={app.purchase.ctaUrl}
                  className='inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:bg-stone-800 active:scale-95 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
                >
                  <Mail aria-hidden='true' className='h-4 w-4' />
                  {app.purchase.ctaLabel || '购买 Pro'}
                </a>
              )
            )}
          </div>
          <ul className='mt-5 grid gap-2 sm:grid-cols-3'>
            {app.purchase.points.map(point => (
              <li
                key={point}
                className='flex items-start gap-2 text-sm text-stone-700 dark:text-stone-300'
              >
                <Check
                  aria-hidden='true'
                  className='mt-0.5 h-4 w-4 shrink-0 text-emerald-500'
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          {app.purchase.note && (
            <p className='mt-5 border-t border-stone-200/70 pt-4 text-sm leading-6 text-stone-600 dark:border-white/10 dark:text-stone-400'>
              {app.purchase.note}
              {app.purchase.claimUrl && (
                <>
                  {' '}
                  <Link
                    href={app.purchase.claimUrl}
                    className='font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:text-lime-700 dark:text-stone-100 dark:hover:text-lime-300'
                  >
                    {app.purchase.claimLabel || '自助领取激活码 →'}
                  </Link>
                </>
              )}
              {app.purchase.checkout && app.purchase.ctaUrl && (
                <>
                  {' · '}
                  <a
                    href={app.purchase.ctaUrl}
                    className='underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:hover:text-white'
                  >
                    {app.purchase.ctaLabel || '邮件联系'}
                  </a>
                </>
              )}
            </p>
          )}
        </section>
      )}

      {/* Tech Stack & Support Links */}
      <section className='mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200/80 bg-white px-6 py-5 dark:border-white/10 dark:bg-white/[0.03]'>
        <div className='flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400'>
          <span className='code-font font-semibold text-stone-700 dark:text-stone-200'>
            TECH STACK:
          </span>
          {app.stack.map(item => (
            <span
              key={item}
              className='rounded-md bg-stone-100 px-2.5 py-1 text-stone-700 dark:bg-white/10 dark:text-stone-200'
            >
              {item}
            </span>
          ))}
        </div>

        <div className='flex flex-wrap items-center gap-4 text-sm'>
          {app.supportPath && (
            <Link
              href={app.supportPath}
              className='text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            >
              {isZh ? '使用帮助' : 'Support'}
            </Link>
          )}
          {app.privacyPath && (
            <Link
              href={app.privacyPath}
              className='text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            >
              {isZh ? '隐私政策' : 'Privacy'}
            </Link>
          )}
          {app.termsPath && (
            <Link
              href={app.termsPath}
              className='text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            >
              {isZh ? '服务条款' : 'Terms'}
            </Link>
          )}
        </div>
      </section>

      {/* More Apps */}
      <section className='mt-16 border-t border-stone-300/70 pt-12 dark:border-white/10'>
        <div className='flex items-end justify-between gap-4'>
          <div>
            <p className='code-font text-xs tracking-[0.16em] text-stone-500 dark:text-stone-400'>
              MORE BY TALLJACK
            </p>
            <h2 className='heading-font mt-2 text-xl font-semibold text-stone-950 dark:text-stone-100'>
              {isZh ? '更多独立作品' : 'More Indie Apps'}
            </h2>
          </div>
          <Link
            href='/tools'
            className='inline-flex items-center gap-1 text-sm text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
          >
            {isZh
              ? `查看全部 ${allApps.length} 款应用`
              : `View all ${allApps.length} apps`}
            <ArrowUpRight aria-hidden='true' className='h-4 w-4' />
          </Link>
        </div>

        <div className='mt-6 grid gap-4 sm:grid-cols-2'>
          {otherApps.map(item => (
            <Link
              key={item.slug}
              href={item.route}
              className='group flex items-start gap-3.5 rounded-xl border border-stone-200/80 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20'
            >
              <AppIconTile app={item} size='sm' />
              <div className='min-w-0 flex-1'>
                <div className='flex items-center justify-between gap-2'>
                  <h3 className='truncate font-semibold text-stone-950 group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                    {item.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden='true'
                    className='h-4 w-4 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  />
                </div>
                <p className='mt-1 line-clamp-2 text-xs leading-5 text-stone-600 dark:text-stone-400'>
                  {item.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
