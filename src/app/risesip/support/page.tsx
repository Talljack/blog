import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'StandSip (小歇) Support',
  description:
    'Help with StandSip (小歇) Apple Watch wrist haptics, Apple Health auto-deferral, JSON backups, and StandSip Pro lifetime unlock.',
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
        Support · 技术支持
      </h1>
      <p className='mt-4 leading-7'>
        Need help with StandSip (小歇)? Email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>{' '}
        with your iPhone / Apple Watch model, iOS / watchOS version, and a short
        description of the issue.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Apple Watch wrist haptics not vibrating?
          </h2>
          <p className='mt-3'>
            Open StandSip once on your Apple Watch and allow Notifications and
            Apple Health access. In StandSip on iPhone (Settings → Watch Rules),
            enable &ldquo;Apple Watch Wrist Buzz Only&rdquo; so an unlocked
            iPhone never intercepts wrist alerts. For stronger wrist taps, set
            Watch Settings → Sounds &amp; Haptics → Haptic Alerts to Prominent.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Apple Health sync &amp; auto-deferral
          </h2>
          <p className='mt-3'>
            Ensure all read/write toggles are enabled in iPhone Settings →
            Privacy &amp; Security → Health → StandSip. Walking 50+ steps or
            standing 1+ minute automatically defers your next sedentary alert.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Restoring StandSip Pro &amp; JSON Backups
          </h2>
          <p className='mt-3'>
            StandSip Pro is a one-time lifetime purchase with Family Sharing (no
            subscriptions). On a new device, open Settings → StandSip Pro →
            Restore Purchases. Full JSON backup and restore under Settings →
            Data &amp; Privacy is always free.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/risesip/privacy'>
          Privacy Policy
        </Link>
      </div>
    </article>
  )
}
