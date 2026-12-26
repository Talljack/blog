import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Continuo (有续) Terms of Use · 使用条款',
  description:
    'Terms of Use and StoreKit purchase disclosures for Continuo (有续).',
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
        Terms of Use · 使用条款
      </h1>
      <p className='mt-4 leading-7'>
        Your use of Continuo (有续) is governed by Apple&apos;s Standard
        Licensed Application End User License Agreement (EULA):{' '}
        <a
          className='underline underline-offset-4'
          href='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
          rel='noreferrer'
          target='_blank'
        >
          https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
        </a>
        .
      </p>
      <p className='mt-2 text-sm text-stone-500 dark:text-stone-400'>
        Last updated: December 26, 2026
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Continuo Pro Subscriptions &amp; Lifetime Unlock
          </h2>
          <p className='mt-3'>
            Continuo Pro is offered as an optional auto-renewable subscription
            or one-time lifetime unlock where displayed in the app. Payment is
            charged to your Apple Account upon confirmation of purchase.
            Auto-renewable subscriptions renew automatically unless canceled at
            least 24 hours before the end of the current billing period in iOS
            Settings → Apple Account → Subscriptions.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Personal Habit Data &amp; Backups
          </h2>
          <p className='mt-3'>
            Because Continuo stores your habit records locally on your device
            and in your private iCloud container without developer servers, we
            recommend enabling iCloud sync or exporting periodic JSON backups so
            your records remain safe when changing devices.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Contact
          </h2>
          <p className='mt-3'>
            Questions about these terms? Email{' '}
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
        <Link className='underline underline-offset-4' href='/youji/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline underline-offset-4' href='/youji/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
