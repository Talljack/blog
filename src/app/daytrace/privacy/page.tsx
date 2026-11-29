import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Daytrace Privacy Policy · 日迹隐私政策',
  description:
    'How Daytrace (日迹) handles Screen Time, Apple Health, location visits, calendar events, AI features, iCloud Companion Space, and StoreKit purchases.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pb-16 text-gray-700 dark:text-gray-300'>
      <p className='text-sm font-medium text-orange-600 dark:text-orange-400'>
        Daytrace · 日迹
      </p>
      <h1 className='mt-3 text-3xl font-semibold text-gray-950 dark:text-gray-50'>
        Privacy Policy · 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        Daytrace (日迹) is an independent iOS app developed by Yugang Cao
        (Talljack) that brings your daily app usage, Apple Health activity,
        place visits, calendar events, and quick notes into one private personal
        timeline.
      </p>
      <p className='mt-2 text-sm'>Last updated: November 29, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            1. Local-first storage · 本机优先存储
          </h2>
          <p className='mt-3'>
            Your personal timeline entries, custom app category rules, daily
            goals, and profile settings are stored locally on your device using
            SwiftData and your device’s private App Group container. Daytrace
            does not operate any third-party cloud database for your timeline
            and contains no advertising or cross-app tracking SDKs.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            2. Screen Time (Family Controls &amp; DeviceActivity)
          </h2>
          <p className='mt-3'>
            With your explicit authorization, Daytrace uses Apple’s
            FamilyControls and DeviceActivity frameworks solely to render your
            own unified daily timeline and category statistics inside Apple’s
            sandboxed report extension. System Screen Time app tokens never
            leave your device and are never uploaded to any server or shared
            with third parties.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            3. Apple Health, Calendar, and Location Visits
          </h2>
          <p className='mt-3'>
            All integrations are strictly opt-in. Apple Health (steps, walking
            and running, workouts, sleep, headphone audio), Calendar events, and
            CoreLocation place visits are read only when you enable them and are
            saved locally into your personal timeline. Health data is never used
            for advertising or sold to third parties.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            4. Optional AI Assistant (DeepSeek)
          </h2>
          <p className='mt-3'>
            Daytrace classifies apps locally first using an offline rule engine.
            Only when you explicitly use the AI Assistant (Quick Note parsing,
            Daily Review, or unfamiliar app classification) does the app send
            the minimal text snippet or daily summary needed to generate your
            response via HTTPS to DeepSeek’s API. No Apple Screen Time tokens,
            account passwords, or raw location coordinates are transmitted.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            5. Companion Space (Mutual-Consent iCloud Sharing)
          </h2>
          <p className='mt-3'>
            Companion Space is disabled by default and requires explicit mutual
            consent from both participants before sharing anything. Syncing uses
            Apple’s private/shared CloudKit database
            (iCloud.com.yugangcao.daytrace) or user-initiated direct sync codes
            with zero developer backend servers. You choose per-category
            permissions (App usage, Health &amp; sleep, Locations, Notes — with
            Locations and Notes off by default) and may revoke sharing and
            delete your shared iCloud zone at any time with one tap.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            6. In-App Purchases
          </h2>
          <p className='mt-3'>
            Optional Daytrace Pro plans (Monthly, Yearly, Lifetime) are
            processed directly by Apple through StoreKit. Daytrace never
            receives your payment card details.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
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
        <Link className='underline' href='/daytrace/support'>
          Support
        </Link>
        <Link className='underline' href='/daytrace/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
