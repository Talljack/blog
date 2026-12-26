import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'EchoType Support',
  description:
    'Help with EchoType English practice, cloud sync, speech, and account data.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/echotype'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-lime-700 hover:underline dark:text-lime-400'
      >
        ← EchoType
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Support
      </h1>
      <p className='mt-4 leading-7'>
        For help with EchoType, email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>
        . Include your device model, iOS version, and a description of the
        problem. Do not send passwords or API keys.
      </p>
      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold'>Getting started</h2>
          <p className='mt-3'>
            Open Today for your daily plan, Courses for lessons, Materials to
            browse or import content, Review for spaced repetition, and Notes
            for saved expressions. Core practice works without an account. An
            internet connection is required to load the learning interface.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>Speech and AI features</h2>
          <p className='mt-3'>
            For speaking practice, allow microphone and speech recognition
            access in iOS Settings. If an AI feature is unavailable, check your
            selected provider and API key in EchoType Settings. Third-party
            providers may have their own usage limits and charges.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>Accounts and data deletion</h2>
          <p className='mt-3'>
            Sign-in is optional and is used for cloud sync. For an account or
            cloud-data deletion request, email support@talljack.com and identify
            the account concerned. Deleting local data or removing the app does
            not delete previously synchronized cloud data.
          </p>
        </section>
      </div>
      <div className='mt-10 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/echotype/privacy'>
          Privacy Policy
        </Link>
        <a className='underline' href='https://echo-type.app'>
          Open EchoType
        </a>
        <a
          className='underline'
          href='https://github.com/Talljack/echo-type/issues'
        >
          Report an issue
        </a>
      </div>
    </article>
  )
}
