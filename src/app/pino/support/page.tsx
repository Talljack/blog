import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pino (拾票) Support',
  description:
    'Help with Pino (拾票) Shortcuts auto bookkeeping, receipt OCR, Rove vehicle sync, JSON backups, iCloud sync, and Pino Pro.',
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
        Support
      </h1>
      <p className='mt-4 leading-7'>
        Need help with Pino (拾票)? Email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>{' '}
        with your device model, iOS/iPadOS version, and a short description of
        the issue. Please do not send unredacted bank statements or passwords.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Shortcuts screenshot auto bookkeeping
          </h2>
          <p className='mt-3'>
            Tap the green + button → Shortcuts → &ldquo;Add Pino Screenshot
            Shortcut&rdquo; to install the signed Apple Shortcut. Bind it to
            Control Center, Action Button, Back Tap, or AssistiveTouch to log
            payment screenshots in one tap using on-device Apple Vision OCR.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Rove (毛豆漫行) vehicle expense bridge
          </h2>
          <p className='mt-3'>
            When enabled in Shortcuts settings, vehicle-related bills (EV
            charging, parking, highway tolls, car wash, and maintenance) are
            automatically tagged with #用车 in Pino and synced locally to Rove.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Backups, migration, and CSV export
          </h2>
          <p className='mt-3'>
            Open Profile → Migrate &amp; Import to import CSV ledgers from other
            bookkeeping apps. Open Profile → Data, Sync &amp; Entries to create
            a free restorable JSON backup or export all entries to CSV.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Pino Pro subscriptions
          </h2>
          <p className='mt-3'>
            Subscriptions are managed and billed by Apple. To restore a previous
            purchase, open Profile → Pino Pro and tap Restore Purchases. To
            cancel or request a refund, use your Apple Account subscription
            settings or Apple’s Report a Problem page.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/pino/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/pino/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
