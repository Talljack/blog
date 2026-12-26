import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Echo Learn Privacy Policy · Echo Learn 隐私政策',
  description:
    'How Echo Learn handles local learning data, Sign in with Apple, iCloud sync, microphone and speech recognition, curated podcasts, and cloud lessons.',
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
        Privacy Policy · 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        Echo Learn is a native iOS English learning app developed by Yugang Cao
        (Talljack) for listening, speaking, reading, writing, and vocabulary
        practice. Echo Learn contains no third-party advertising SDKs, no
        third-party analytics, and performs no cross-app tracking.
      </p>
      <p className='mt-2 text-sm'>Last updated: November 29, 2026</p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Local-first storage · 本机优先存储
          </h2>
          <p className='mt-3'>
            Your practice records, vocabulary book, notes, favorites, voice
            recordings, and user-imported texts or media are stored locally in
            your device sandbox. Core lessons, vocabulary drills, and progress
            tracking work offline without creating an account.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. Sign in with Apple &amp; iCloud Sync · Apple 登录与 iCloud 同步
          </h2>
          <p className='mt-3'>
            Signing in is completely optional. If you choose Sign in with Apple,
            Echo Learn stores your Apple user identifier, name (if shared), and
            email address (if shared) solely to display your account and sync
            your learning progress across devices using your personal Apple
            iCloud private database (CloudKit / iCloud Key-Value Store). The
            developer cannot access your private iCloud container data.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Microphone &amp; Speech Recognition · 麦克风与语音识别
          </h2>
          <p className='mt-3'>
            Speaking practice, shadowing score, and on-device subtitle
            extraction request microphone and speech recognition permissions
            only when you trigger those features. Speech recognition runs
            on-device using Apple’s frameworks by default. You can revoke these
            permissions anytime in iOS Settings.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            4. Cloud Lesson Catalogue &amp; Podcasts · 云端课库与英文播客
          </h2>
          <p className='mt-3'>
            When you refresh the cloud lesson catalogue, browse curated English
            podcasts, or subscribe to a custom RSS feed, Echo Learn fetches
            publicly hosted manifests, RSS feeds, and audio files directly over
            HTTPS from their respective hosts. Optional self-hosted AI or sync
            servers are contacted only when you explicitly configure an endpoint
            and grant consent.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            5. Data Export, Deletion &amp; Contact · 数据导出、删除与联系我们
          </h2>
          <p className='mt-3'>
            You can export a local JSON backup or CSV vocabulary list anytime in
            Profile → Settings → Data &amp; Privacy, or clear local practice
            data. If signed in with Apple, open Profile → Account &amp; Sync →
            Delete Account &amp; Cloud Data to permanently delete local and
            iCloud data for that account, and optionally revoke Apple ID access
            in iOS Settings. For privacy questions, email{' '}
            <a className='underline' href='mailto:support@talljack.com'>
              support@talljack.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className='mt-12 flex flex-wrap gap-5 text-sm'>
        <Link className='underline' href='/echo-learn/support'>
          Support
        </Link>
        <Link className='underline' href='/echo-learn/terms'>
          Terms of Use
        </Link>
      </div>
    </article>
  )
}
