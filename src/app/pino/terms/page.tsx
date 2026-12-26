import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pino (拾票) Terms of Use',
  description:
    'Terms of Use and auto-renewable subscription disclosures for Pino (拾票).',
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
        Terms of Use
      </h1>
      <p className='mt-4 leading-7'>
        Your use of Pino (拾票) is governed by Apple’s Standard Licensed
        Application End User License Agreement (EULA):{' '}
        <a
          className='underline'
          href='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
          rel='noreferrer'
          target='_blank'
        >
          https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
        </a>
        .
      </p>
      <p className='mt-2 text-sm'>Last updated: December 12, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Pino Pro Auto-Renewable Subscriptions
          </h2>
          <p className='mt-3'>
            Pino Pro is offered as an optional monthly or annual auto-renewable
            subscription (with an optional 7-day free trial for eligible new
            subscribers where displayed). Payment is charged to your Apple ID
            account upon confirmation of purchase. Subscriptions renew
            automatically unless canceled at least 24 hours before the end of
            the current billing period. You can manage or cancel your
            subscription anytime in your iOS Settings → Apple Account →
            Subscriptions.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Informational Insights Disclaimer
          </h2>
          <p className='mt-3'>
            Pino’s spending statistics, subscription reminders, and optional AI
            Cashflow Check-up summaries are provided for personal informational
            reference only and do not constitute professional financial, tax, or
            investment advice.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Contact
          </h2>
          <p className='mt-3'>
            Questions about these terms? Email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/pino/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/pino/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
