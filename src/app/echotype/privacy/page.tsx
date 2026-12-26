import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'EchoType Privacy Policy',
  description:
    'How EchoType handles learning content, accounts, speech, and AI requests.',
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
        Privacy Policy
      </h1>
      <p className='mt-4 leading-7'>
        EchoType is an English learning app operated by Yugang Cao (Talljack).
        This policy covers the iOS app and its learning service at
        echo-type.app.
      </p>
      <p className='mt-2 text-sm'>Last updated: October 12, 2026</p>
      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold'>
            Learning data on your device
          </h2>
          <p className='mt-3'>
            EchoType stores learning materials, practice records, review
            schedules, saved words, notes, imported media, conversations, and
            settings in the app’s local storage. Core learning can be used
            without an account. The iOS app loads the learning interface from
            echo-type.app, so an internet connection is required.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>
            Optional accounts and cloud sync
          </h2>
          <p className='mt-3'>
            If you sign in, our authentication service, Supabase, processes your
            email address, account identifier, and any profile information
            supplied by the sign-in provider. When cloud sync is enabled,
            supported learning records and content are sent to Supabase to
            synchronize them with your account across devices. You can sign out
            to stop using your account on that device.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>
            Microphone and speech recognition
          </h2>
          <p className='mt-3'>
            Speaking and pronunciation practice request microphone and speech
            recognition permission. Audio is processed through Apple’s speech
            recognition service when you use native recognition; processing may
            involve Apple’s servers. If you use a configured transcription or
            pronunciation provider, audio or transcripts are sent to that
            provider through the learning service. Imported recordings may be
            stored locally as learning materials. You can revoke microphone or
            speech recognition permission in iOS Settings.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>
            AI, translation, and text-to-speech
          </h2>
          <p className='mt-3'>
            When you request AI chat, content generation, translation,
            assessment, or speech synthesis, the text, relevant practice
            context, and any audio needed for that request are sent to the
            selected service. A user-configured API key may be sent through
            EchoType’s server to authenticate with that provider. Free or
            platform-provided features may use a service chosen by EchoType.
            Providers process requests under their own privacy policies; avoid
            submitting information you do not want them to receive.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>
            Imports and service operation
          </h2>
          <p className='mt-3'>
            Files, recordings, URLs, or text you submit for server-assisted
            import, extraction, or transcription are sent to the learning
            service and, where needed, the processing provider. Hosting and
            service providers may process network information such as IP
            addresses, request times, and errors to deliver the service, prevent
            abuse, and diagnose failures. Local practice progress is used to
            provide your learning statistics and review schedule.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>Sharing and third parties</h2>
          <p className='mt-3'>
            Information is shared with providers needed to deliver the features
            you use, or when you choose to export or share content. EchoType
            does not use your learning content for advertising. External links
            and third-party sign-in or AI services have their own privacy
            policies. Data may be processed in countries other than your own
            depending on the services used.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>
            Retention, deletion, and your choices
          </h2>
          <p className='mt-3'>
            Local data remains until you delete it or clear the app’s storage.
            Clearing local storage does not delete previously synchronized cloud
            data. To request deletion of your account or cloud data, contact
            support@talljack.com and identify the account concerned. Provider
            retention rules apply to requests processed by third-party services.
            You can choose not to sign in, disable cloud sync, remove configured
            API keys, and decline optional device permissions.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>Children and policy updates</h2>
          <p className='mt-3'>
            EchoType is a general learning app and is not directed specifically
            at children under 13. If you believe a child has provided personal
            information without appropriate consent, contact us. Updates to this
            policy will be posted here with a revised date.
          </p>
        </section>
        <section>
          <h2 className='text-lg font-semibold'>Contact</h2>
          <p className='mt-3'>
            For privacy questions or deletion requests, email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            . For technical support, visit{' '}
            <a
              className='underline'
              href='https://github.com/Talljack/echo-type/issues'
            >
              EchoType’s support page
            </a>
            .
          </p>
        </section>
      </div>
      <p className='mt-10 text-sm'>
        <Link className='underline' href='/echotype/support'>
          EchoType Support
        </Link>
      </p>
    </article>
  )
}
