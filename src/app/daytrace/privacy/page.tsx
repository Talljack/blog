import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Daymark Privacy Policy · 日迹隐私政策',
  description:
    'How Daymark (日迹, formerly Daytrace) handles Screen Time, Apple Health, location visits, calendar events, photos, Daymark AI, iCloud Companion Space, and StoreKit purchases.',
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
        Privacy Policy · 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        Daymark (日迹, formerly Daytrace) is an independent iOS app developed by
        Yugang Cao (Talljack) that brings your daily app usage, Apple Health
        activity, place visits, calendar events, and photo moments into one
        private personal timeline.
      </p>
      <p className='mt-2 text-sm'>Last updated: December 13, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Local-first storage · 本机优先存储
          </h2>
          <p className='mt-3'>
            Your personal timeline entries, footprint history, photo moments,
            custom app category rules, daily goals, and profile settings are
            stored locally on your device using SwiftData and your device’s
            private App Group container. You can export or restore a complete
            local <code>.daymark</code> archive (including compressed photos) or
            JSON backup at any time. Daymark operates no third-party cloud
            database for your timeline and contains no advertising or cross-app
            tracking SDKs.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Screen Time (Family Controls &amp; DeviceActivity)
          </h2>
          <p className='mt-3'>
            With your explicit authorization, Daymark uses Apple’s
            FamilyControls and DeviceActivity frameworks solely to render your
            own unified daily timeline and category statistics inside Apple’s
            sandboxed report extension. System Screen Time app tokens never
            leave your device and are never uploaded to any server or shared
            with third parties.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Apple Health, Calendar, Location Visits &amp; Photos
          </h2>
          <p className='mt-3'>
            All integrations are strictly opt-in. Apple Health (steps, walking
            and running, workouts, sleep, headphone audio), Calendar events, and
            CoreLocation place visits are read only when you enable them and are
            saved locally into your personal timeline. Photo Library write
            access (Add Only) is requested only when you tap Save Poster to save
            a recap or footprint image to your Photos. Health and photo data are
            never used for advertising or sold to third parties.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            4. Optional Daymark AI (Powered by DeepSeek)
          </h2>
          <p className='mt-3'>
            Daymark classifies apps locally first using an offline rule engine.
            Only when you use Daymark AI (next-morning daily/weekly/monthly
            recap, Quick Note parsing, follow-up Q&amp;A, or opt-in app
            classification) does the app send the minimal anonymized summary or
            snippet needed to generate your response via HTTPS through Daymark’s
            AI service to DeepSeek’s API. No Apple Screen Time tokens, account
            passwords, or raw GPS coordinates are transmitted. Optional thumbs
            up/down feedback records only the anonymous rating, reason tag,
            tone, and locale with zero personal data.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            5. Companion Space (Mutual-Consent iCloud Sharing)
          </h2>
          <p className='mt-3'>
            Companion Space is disabled by default and requires explicit mutual
            consent from both participants before sharing anything. Syncing uses
            Apple’s private/shared CloudKit database
            (iCloud.com.yugangcao.daytrace) or user-initiated direct sync codes
            with zero developer backend servers. You choose per-category
            permissions (App usage, Health &amp; sleep, Locations with optional
            sensitive place keyword masking, and Notes — with Locations and
            Notes off by default) and may revoke sharing and delete your shared
            iCloud zone at any time with one tap.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            6. In-App Purchases
          </h2>
          <p className='mt-3'>
            Optional Daymark Pro plans (Monthly, Yearly with 7-day free trial,
            and Lifetime one-time unlock) and App Store Offer Codes are
            processed directly by Apple through StoreKit. Daymark never receives
            your payment card details.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            7. Data Deletion &amp; Contact
          </h2>
          <p className='mt-3'>
            You can clear all local records inside Profile → Clear Records,
            revoke Companion Space sharing at any time, or uninstall the app to
            remove all local data. Questions? Email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/daymark/support'>
          Support
        </Link>
        <Link className='underline' href='/daymark/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
