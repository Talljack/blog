import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Continuo (有续) Privacy Policy · 隐私政策',
  description:
    'How Continuo (有续) protects your habit logs, widgets, optional private iCloud sync, and StoreKit 2 purchases with zero ads or tracking.',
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
        Privacy Policy · 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        Continuo (有续) is an independent native iOS habit and daily rhythm
        tracker developed by Yugang Cao (Talljack). Continuo requires no account
        registration, operates zero developer backend servers for your personal
        data, and contains zero third-party advertising or tracking SDKs.
      </p>
      <p className='mt-2 text-sm text-stone-500 dark:text-stone-400'>
        Last updated: December 26, 2026
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Local-First Storage · 本机优先存储
          </h2>
          <p className='mt-3'>
            All habits, check-in timestamps, notes, reminders, and widget states
            are stored locally on your device inside Continuo&apos;s private
            SwiftData and App Group sandbox container so Home Screen and Lock
            Screen widgets can render offline instantaneously.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Optional Private iCloud Sync · 私有 iCloud 同步
          </h2>
          <p className='mt-3'>
            When iCloud is enabled on your Apple device, Continuo can sync your
            habit records across your own Apple devices through Apple&apos;s
            private CloudKit database. Your data remains strictly inside your
            personal Apple Account and is never accessible to the developer or
            any third party.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Notifications · 本地提醒通知
          </h2>
          <p className='mt-3'>
            Optional habit reminders are scheduled 100% locally on your device
            using Apple&apos;s UserNotifications framework. No push tokens or
            habit schedules are sent to external servers.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            4. In-App Purchases · 应用内购买
          </h2>
          <p className='mt-3'>
            Optional Continuo Pro unlocks are processed directly by Apple via
            StoreKit 2. Continuo verifies entitlements locally on-device and
            never receives your payment card or billing details.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            5. Data Export, Deletion &amp; Contact · 数据导出、删除与联系
          </h2>
          <p className='mt-3'>
            You can export your records, delete individual habits, or wipe all
            local data anytime inside Continuo. Uninstalling the app removes
            local device data, and private iCloud data can be managed in iOS
            Settings → Apple Account → iCloud. Questions? Email{' '}
            <a
              className='font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 dark:text-stone-100'
              href='mailto:support@talljack.com'
            >
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 border-t border-stone-200/80 pt-6 text-sm dark:border-white/10'>
        <Link className='underline underline-offset-4' href='/youji'>
          Continuo Overview
        </Link>
        <Link className='underline underline-offset-4' href='/youji/support'>
          Support
        </Link>
        <Link className='underline underline-offset-4' href='/youji/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
