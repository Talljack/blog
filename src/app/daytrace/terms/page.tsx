import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Daymark Terms of Use · 日迹使用条款',
  description:
    'Terms of Use for Daymark (日迹, formerly Daytrace) and Daymark Pro subscriptions & Lifetime purchase.',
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
        Terms of Use · 使用条款
      </h1>
      <p className='mt-4 leading-7'>
        Use of Daymark (日迹, formerly Daytrace) is governed by Apple’s Standard
        End User License Agreement (EULA) and the terms below.
      </p>
      <p className='mt-2 text-sm'>Last updated: December 13, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Apple Standard EULA
          </h2>
          <p className='mt-3'>
            Daymark is licensed under Apple’s Standard Licensed Application End
            User License Agreement:{' '}
            <a
              className='underline'
              href='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
            >
              https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Auto-renewable subscriptions, Lifetime unlock &amp; AI fair use
          </h2>
          <p className='mt-3'>
            Daymark Pro offers optional Monthly and Yearly (with 7-day free
            trial for eligible accounts) auto-renewable subscriptions as well as
            a one-time Lifetime purchase (¥88 / $12.99 equivalent). Payment is
            charged to your Apple Account at confirmation of purchase.
            Auto-renewable subscriptions renew automatically unless canceled at
            least 24 hours before the end of the current period. You can manage
            or cancel your subscription anytime in your Apple Account settings.
            Pro AI features include generous personal fair-use limits (up to 8
            AI requests per day and 60 per rolling 30-day period) to keep the
            service fast and sustainable.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Mutual-consent sharing
          </h2>
          <p className='mt-3'>
            Companion Space is designed strictly for transparent, mutual-consent
            sharing between consenting adults. You may only share your own
            timeline and view timelines explicitly authorized by another user.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Contact
          </h2>
          <p className='mt-3'>
            Questions? Email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/daymark/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/daymark/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
