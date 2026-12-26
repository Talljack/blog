import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Continuo (有续) Support · 使用支持',
  description:
    'Help with Continuo (有续) habit tracking, Home & Lock Screen widgets, flexible weekly cadences, iCloud sync, and Continuo Pro.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/youji'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-rose-700 hover:underline dark:text-rose-400'
      >
        ← Continuo · 有续
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Support · 技术支持与使用帮助
      </h1>
      <p className='mt-4 leading-7'>
        Need help with Continuo (有续)? Email{' '}
        <a
          className='font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 dark:text-stone-100'
          href='mailto:support@talljack.com'
        >
          support@talljack.com
        </a>{' '}
        with your iPhone model, iOS version, and a short description of the
        issue.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Home &amp; Lock Screen Widgets · 桌面与锁屏小组件打卡
          </h2>
          <p className='mt-3'>
            Long-press your iPhone Home Screen or Lock Screen → tap{' '}
            <strong>+</strong> → search for <strong>Continuo / 有续</strong> to
            add one-tap check-in or annual heatmap widgets. Interactive widgets
            on iOS 17+ let you complete today&apos;s habits directly from the
            Home Screen without opening the app.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Flexible Cadences &amp; Rhythm Heatmaps · 弹性周期与热力图
          </h2>
          <p className='mt-3'>
            When creating or editing a habit, you can choose daily, X times per
            week, or specific weekdays. Missing an off-day never resets your
            overall consistency heatmap, keeping long-term habit building calm
            and sustainable.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. iCloud Sync &amp; Local Backups · 私有 iCloud 同步与本地备份
          </h2>
          <p className='mt-3'>
            Continuo stores all habits and check-in logs locally on your device
            via SwiftData and syncs automatically through your personal Apple
            iCloud container when iCloud is enabled in iOS Settings. You can
            also export or restore a local JSON backup anytime inside Settings →
            Data &amp; Backup.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            4. Continuo Pro Purchases · 恢复购买与订阅管理
          </h2>
          <p className='mt-3'>
            Continuo Pro unlocks unlimited habits, full historical heatmaps, and
            advanced rhythm insights. All purchases are processed by Apple
            StoreKit 2. To restore purchases on a new device, open Settings →
            Continuo Pro → Restore Purchases. Manage or cancel subscriptions
            anytime in iOS Settings → Apple Account → Subscriptions.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 border-t border-stone-200/80 pt-6 text-sm dark:border-white/10'>
        <Link className='underline underline-offset-4' href='/youji'>
          Continuo Overview
        </Link>
        <Link className='underline underline-offset-4' href='/youji/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline underline-offset-4' href='/youji/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
