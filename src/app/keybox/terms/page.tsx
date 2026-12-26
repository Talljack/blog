import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'KeyBox Terms of Use · 用户协议',
  description:
    'Terms of Use for KeyBox iOS and macOS encrypted password and secrets vault.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/keybox'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400'
      >
        ← KeyBox · Local Encrypted Vault
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Terms of Use / 用户协议
      </h1>
      <p className='mt-2 text-sm text-gray-500'>
        Last updated: December 12, 2026
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. License &amp; Apple Standard EULA
          </h2>
          <p className='mt-3'>
            Your use of KeyBox on iOS and macOS is governed by Apple&apos;s
            Standard Licensed Application End User License Agreement (EULA),
            available at{' '}
            <a
              href='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
              className='text-blue-600 underline dark:text-blue-400'
              target='_blank'
              rel='noreferrer'
            >
              apple.com/legal/internet-services/itunes/dev/stdeula
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Local Data Responsibility / 本地数据安全责任
          </h2>
          <p className='mt-3'>
            Because KeyBox is 100% local-first and never stores your master key
            or plaintext secrets on developer servers, we cannot recover lost
            data or forgotten <code>.kbvault</code> backup passphrases. Please
            keep regular encrypted backups or enable iCloud sync.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. KeyBox Pro Lifetime &amp; Subscriptions / 买断与订阅
          </h2>
          <p className='mt-3'>
            KeyBox Pro is available as a one-time Lifetime purchase or an
            auto-renewing Yearly subscription (with a 7-day free trial for
            eligible accounts). Subscriptions auto-renew unless canceled at
            least 24 hours before the end of the current period in Apple ID
            Subscription Settings. Canceling a subscription never deletes or
            locks out your existing saved vault items or backup exports.
          </p>
        </section>

        <div className='border-t border-stone-200/80 pt-6 text-xs dark:border-white/10'>
          <Link
            href='/keybox/privacy'
            className='text-blue-600 hover:underline dark:text-blue-400'
          >
            Privacy Policy
          </Link>
          <span className='mx-2'>·</span>
          <Link
            href='/keybox/support'
            className='text-blue-600 hover:underline dark:text-blue-400'
          >
            Support &amp; User Guide
          </Link>
        </div>
      </div>
    </article>
  )
}
