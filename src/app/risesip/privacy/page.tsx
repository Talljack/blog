import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'StandSip (小歇) Privacy Policy',
  description:
    'How StandSip (小歇) handles Apple Health data, Apple Watch haptics, local-only JSON backups, and StoreKit 2 one-time purchases with zero cloud tracking.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/risesip'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400'
      >
        ← StandSip · 小歇
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Privacy Policy · 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        StandSip (小歇, <code>com.talljack.risesip</code>) is an independent iOS
        and watchOS app developed by Yugang Cao (Talljack) for anti-sedentary
        wrist reminders, hydration tracking, and daily wellness rhythm insights.
      </p>
      <p className='mt-2 text-sm'>Last updated: December 24, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            100% On-Device &amp; Zero Backend Servers
          </h2>
          <p className='mt-3'>
            StandSip requires no account, no login, and connects to no developer
            servers. All rhythm schedules, custom Watch rules, break logs, water
            intake records, and preferences are stored exclusively on your
            iPhone and paired Apple Watch via local App Group storage and Apple
            WatchConnectivity. StandSip contains zero third-party analytics,
            advertising, or tracking SDKs.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Apple Health (HealthKit) Data
          </h2>
          <p className='mt-3'>
            With your explicit permission, StandSip reads stand time, stand
            hours, exercise minutes, step counts, heart rate, resting heart
            rate, HRV, sleep analysis, and dietary water from Apple Health
            strictly on-device to calculate auto-deferral and display daily
            charts. When you log or undo a drink in StandSip, it writes or
            deletes the corresponding dietary water sample in Apple Health.
            HealthKit data is never transmitted off your device, never sold, and
            never used for advertising.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Non-Medical Wellness Positioning
          </h2>
          <p className='mt-3'>
            StandSip is designed for general wellness, sedentary habit
            management, and hydration tracking. Metrics such as heart rate,
            resting heart rate, HRV, and sleep duration are informational only
            and do not constitute medical advice, diagnosis, or treatment.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            In-App Purchases
          </h2>
          <p className='mt-3'>
            Optional StandSip Pro (one-time lifetime buyout with Family Sharing)
            is processed directly by Apple via StoreKit 2. StandSip verifies
            entitlements locally on-device and never receives your payment
            details.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Data Export &amp; Full Local Deletion
          </h2>
          <p className='mt-3'>
            You can export a complete, free JSON backup or clear all local app
            data at any time under Settings → Data &amp; Privacy. Uninstalling
            the app permanently removes all local data.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Contact
          </h2>
          <p className='mt-3'>
            Questions about privacy? Email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/risesip/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
