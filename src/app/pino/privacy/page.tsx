import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pino (拾票) Privacy Policy',
  description:
    'How Pino (拾票) handles receipt OCR, personal spending records, optional private iCloud sync, opt-in AI cashflow check-ups, and StoreKit 2 purchases.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/pino'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400'
      >
        ← Pino · 拾票
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Privacy Policy
      </h1>
      <p className='mt-4 leading-7'>
        Pino (拾票) is an independent iOS and iPadOS app developed by Yugang Cao
        (Talljack) for effortless screenshot-based auto bookkeeping,
        subscription renewal reminders, and personal cashflow insights.
      </p>
      <p className='mt-2 text-sm'>Last updated: December 12, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            On-device first &amp; zero bank credentials
          </h2>
          <p className='mt-3'>
            Your ledger entries, subscriptions, notes, and receipt attachments
            are stored locally on your device. Optical character recognition
            (OCR) for payment screenshots and receipts runs 100% on-device using
            Apple Vision. Pino never asks for bank logins, payment passwords, or
            email inbox access, and contains no third-party advertising or
            tracking SDKs.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Optional private iCloud sync
          </h2>
          <p className='mt-3'>
            When iCloud is enabled on your Apple device, Pino can synchronize
            your ledger through your private CloudKit database
            (iCloud.com.talljack.youji). Synced data stays inside your personal
            Apple Account and is not readable by the developer. You can disable
            iCloud sync at any time in iOS Settings or inside Pino.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Optional opt-in AI Cashflow Check-up
          </h2>
          <p className='mt-3'>
            Pino offers an optional AI Cashflow Check-up feature powered by
            DeepSeek via an HTTPS proxy. This feature is strictly opt-in: before
            any request is sent, Pino presents an explicit consent sheet. Only
            minimized, aggregated period summaries (totals, category breakdowns,
            and merchant labels you choose to analyze) are transmitted—never raw
            receipt photos, bank details, or personal identifiers. You can
            revoke AI analysis consent at any time under Profile → Preferences
            &amp; Privacy.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Shortcuts, Share Extension &amp; optional Rove bridge
          </h2>
          <p className='mt-3'>
            Screenshots or files you pass through Apple Shortcuts or the iOS
            Share Sheet are processed locally on-device. If you enable the
            optional Rove (毛豆漫行) vehicle expense bridge, recognized vehicle
            expenses (charging, parking, tolls, car wash, maintenance) are
            passed locally to Rove via an on-device URL scheme only when you
            confirm or enable auto-sync.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            In-app purchases
          </h2>
          <p className='mt-3'>
            Optional Pino Pro subscriptions are processed directly by Apple
            through StoreKit 2. Pino verifies entitlements locally on-device and
            never receives your payment card information.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Data retention, export, and deletion
          </h2>
          <p className='mt-3'>
            You can export a complete JSON backup or CSV table at any time, and
            edit or delete any entry directly in Pino. Removing the app deletes
            local device data; private iCloud data can be managed or cleared in
            Apple Settings.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Contact
          </h2>
          <p className='mt-3'>
            If you have privacy questions, email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/pino/support'>
          Support
        </Link>
        <Link className='underline' href='/pino/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
