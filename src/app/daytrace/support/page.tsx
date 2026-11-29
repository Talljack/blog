import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Daytrace Support · 日迹支持与帮助',
  description:
    'Help with Daytrace unified timeline, Screen Time, Shortcuts automation, AI Assistant, Companion Space iCloud sharing, and Daytrace Pro.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pb-16 text-gray-700 dark:text-gray-300'>
      <p className='text-sm font-medium text-orange-600 dark:text-orange-400'>
        Daytrace · 日迹
      </p>
      <h1 className='mt-3 text-3xl font-semibold text-gray-950 dark:text-gray-50'>
        Support · 技术支持
      </h1>
      <p className='mt-4 leading-7'>
        Need help with Daytrace (日迹)? Email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>{' '}
        with your iPhone model, iOS version, and a brief description of the
        issue.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            Unified Timeline &amp; Screen Time
          </h2>
          <p className='mt-3'>
            Grant Screen Time permission in Profile → Data Sources (or tap the
            banner on Timeline) to merge your system app usage with Apple
            Health, location visits, calendar events, and manual entries in one
            chronological timeline. Use the top-right filter button (default
            ≥5m) to hide brief app switches.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            Companion Space (Mutual-Consent iCloud Sharing)
          </h2>
          <p className='mt-3'>
            Open Profile → Companion Space to share selected daily activity
            dimensions with a partner via Apple iCloud or a direct sync code.
            Ensure both devices are signed into iCloud with available storage.
            You can pause sharing or tap Revoke Access anytime to delete your
            shared CloudKit zone immediately.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            Language &amp; Exports
          </h2>
          <p className='mt-3'>
            Switch between System, Simplified Chinese, and English anytime in
            Profile → Language. Export your timeline as Markdown or JSON in
            Profile → Export Preview, or generate a high-resolution daily poster
            card from the Timeline share button.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            Daytrace Pro Subscriptions
          </h2>
          <p className='mt-3'>
            Subscriptions and lifetime purchases are processed by Apple. To
            restore a previous purchase, open Profile → Daytrace Pro and tap
            Restore Purchases. Manage or cancel renewals anytime in your Apple
            Account subscription settings.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/daytrace/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/daytrace/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
