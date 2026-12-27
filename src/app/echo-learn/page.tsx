import type { Metadata } from 'next'
import EchoLearnLandingClient from './EchoLearnLandingClient'

export const metadata: Metadata = {
  title:
    '回声英语 EchoWeave v1.5 — 英语精听、AI 口语陪练与 51.4 万离线词典 | Native Apple English Trainer',
  description:
    'Apple 原生 SwiftUI 打造的英语听说读写精练应用：6 位 HD 音色 AI 免提口语陪练、51.4 万离线快查词典与双语长句翻译、60 套真实情景课、1,851 句盲打词库、Apple Podcasts 播客搜索与 Apple Watch 离线精听，清爽无广告。',
  alternates: { canonical: 'https://www.talljack.me/echo-learn' },
  openGraph: {
    title:
      'EchoWeave v1.5 — Listening, AI Speaking Coach & 514k Offline Dictionary',
    description:
      'Native iPhone, iPad, Mac & Apple Watch English trainer with 6 HD-voice AI speaking partners, 514k offline dictionary, 60 real-world scenarios, 1,851 typing sentences, and Apple Podcasts discovery.',
    url: 'https://www.talljack.me/echo-learn',
    type: 'website',
    images: [{ url: '/echo-learn/zh/01.png', width: 1290, height: 2796 }],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '回声英语 EchoWeave',
  softwareVersion: '1.5.0',
  operatingSystem: 'iOS 26+, iPadOS 26+, macOS (Apple Silicon), watchOS 10+',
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
