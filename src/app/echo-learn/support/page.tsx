import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Echo Learn Support · Echo Learn 技术支持',
  description:
    'Help with Echo Learn listening, speaking, reading, writing, podcasts, cloud lessons, on-device subtitles, and iCloud sync.',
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
        Support · 技术支持
      </h1>
      <p className='mt-4 leading-7'>
        Need help with Echo Learn? Email{' '}
        <a className='underline' href='mailto:support@talljack.com'>
          support@talljack.com
        </a>{' '}
        with your iPhone model, iOS version, and a brief description of the
        issue.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Cloud Lessons &amp; English Podcasts · 云端课库与英文播客
          </h2>
          <p className='mt-3'>
            Pull to refresh in Library (or tap Profile → Settings → Cloud
            Catalogue → Update Now) to sync the latest free cloud lessons. Tap
            Discover Podcasts at the top of Library to preview curated English
            podcast channels, subscribe to any public HTTPS RSS feed, and import
            episodes for practice.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            On-Device Subtitles &amp; Speaking · 本机字幕与口语跟读
          </h2>
          <p className='mt-3'>
            Imported audio and podcasts support one-tap on-device English
            subtitle extraction, sentence-by-sentence dictation, and shadowing
            evaluation. Please allow Microphone and Speech Recognition access in
            iOS Settings → Echo Learn when prompted.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            iCloud Sync &amp; Data Deletion · iCloud 同步与账号删除
          </h2>
          <p className='mt-3'>
            Sign in with Apple under Profile → Account &amp; Sync to sync
            progress across devices via your personal iCloud. You can export
            JSON backups or CSV word lists under Profile → Settings → Data &amp;
            Privacy, or permanently delete account and cloud data in Profile →
            Account &amp; Sync → Delete Account &amp; Cloud Data.
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/echo-learn/privacy'>
          Privacy Policy
        </Link>
        <Link className='underline' href='/echo-learn/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
