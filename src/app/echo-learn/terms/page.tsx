import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Echo Learn Terms of Use · Echo Learn 使用条款',
  description: 'Terms of Use for Echo Learn.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/echo-learn'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-orange-700 hover:underline dark:text-orange-400'
      >
        ← EchoWeave · 回声英语
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Terms of Use · 使用条款
      </h1>
      <p className='mt-4 leading-7'>
        Use of Echo Learn is governed by Apple’s Standard End User License
        Agreement (EULA) and the terms below.
      </p>
      <p className='mt-2 text-sm'>Last updated: November 29, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Apple Standard EULA
          </h2>
          <p className='mt-3'>
            Echo Learn is licensed under Apple’s Standard Licensed Application
            End User License Agreement:{' '}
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
            User-imported materials &amp; third-party RSS feeds
          </h2>
          <p className='mt-3'>
            Echo Learn lets you import personal study materials and subscribe to
            publicly available podcast RSS feeds for personal English practice.
            You are responsible for ensuring you have the right to use any
            materials you import. Third-party podcast feeds remain the property
            of their respective publishers.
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
        <Link className='underline' href='/echo-learn/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/echo-learn/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
