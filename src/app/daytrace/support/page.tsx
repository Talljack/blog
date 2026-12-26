import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Daymark Support · 日迹支持与帮助',
  description:
    'Help with Daymark (日迹, formerly Daytrace) unified timeline, Screen Time, next-morning AI recap, Companion Space, .daymark backup, and Daymark Pro.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/daymark'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400'
      >
        ← DayMark · 日迹
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Support · 技术支持
      </h1>
      <p className='mt-4 leading-7'>
        Need help with Daymark (日迹, formerly Daytrace)? Email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>{' '}
        with your iPhone model, iOS version, and a brief description of the
        issue. You can also open Profile → Setup &amp; User Guide inside the app
        for a visual step-by-step walkthrough.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Unified Timeline, Screen Time &amp; Next-Morning AI Recap
          </h2>
          <p className='mt-3'>
            Grant Screen Time permission in Profile → Data Sources (or during
            onboarding) to merge your system app usage with Apple Health,
            location visits, calendar events, and photo moments in one
            chronological timeline. Enable the morning reminder to receive a
            next-morning AI recap of yesterday’s full 24-hour day in 4
            selectable tones (Warm, Sharp, Concise, Gentle) and export 6-theme
            recap posters.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Companion Space (1 Pro Unlocks 1 Partner Free Share-Back)
          </h2>
          <p className='mt-3'>
            Open Profile → Companion Space to share selected daily activity
            dimensions and read-only footprint maps with a partner via Apple
            iCloud or a direct sync code. One Pro member unlocks 1-to-1 free
            share-back for their invited partner. You can mask sensitive place
            keywords, pause sharing, or tap Revoke Access anytime to delete your
            shared CloudKit zone immediately.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Backups, Footprints &amp; Exports
          </h2>
          <p className='mt-3'>
            Switch between System, Simplified Chinese, and English anytime in
            Profile → Language. Export a full <code>.daymark</code> archive
            (including compressed photos, settings, and AI recaps) under Profile
            → Backup &amp; Restore, or export footprints and timelines as GPX,
            CSV, Markdown, JSON, and 4-layout share posters.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Daymark Pro Subscriptions, Lifetime &amp; Offer Codes
          </h2>
          <p className='mt-3'>
            Monthly, Yearly (7-day free trial), and one-time Lifetime purchases
            (¥88 / $12.99) are processed by Apple. To restore a previous
            purchase or redeem an App Store Offer Code, open Profile → Daymark
            Pro. Manage or cancel auto-renewing subscriptions anytime in your
            Apple Account settings.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/daymark/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/daymark/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
