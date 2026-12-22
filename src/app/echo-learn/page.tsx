import type { Metadata } from 'next'
import EchoLearnLandingClient from './EchoLearnLandingClient'

export const metadata: Metadata = {
  title:
    '回声英语 EchoWeave — 沉浸式英语精听、听写与影子跟读 | Native iOS Shadowing App',
  description:
    '原生 SwiftUI 打造的英语精听与影子跟读应用：逐句循环盲听、句内听写填空、影子跟读打分、语境查词与间隔复习，清爽无广告，支持 iPhone 与 iPad。',
  alternates: { canonical: 'https://www.talljack.me/echo-learn' },
  openGraph: {
    title:
      '回声英语 EchoWeave — Sentence Listening, Dictation & Shadowing for iOS',
    description:
      'Master native English speech with sentence looping, inline dictation, shadowing practice, and contextual spaced-repetition vocab.',
    url: 'https://www.talljack.me/echo-learn',
    type: 'website',
    images: [{ url: '/echo-learn/zh/01.png', width: 1290, height: 2796 }],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '回声英语 EchoWeave',
  operatingSystem: 'iOS, iPadOS',
  applicationCategory: 'EducationApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  url: 'https://www.talljack.me/echo-learn',
  downloadUrl: 'https://apps.apple.com/cn/app/id6840533594',
}

export default function EchoLearnPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <EchoLearnLandingClient />
    </>
  )
}
