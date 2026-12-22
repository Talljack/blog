import type { Metadata } from 'next'
import YoujiLandingClient from './YoujiLandingClient'

export const metadata: Metadata = {
  title:
    '有续 Continuo — 极简原生习惯与日常节奏追踪 | Calm Habit Tracker for iOS',
  description:
    '安静、克制的原生 iOS 习惯追踪工具：桌面小组件一键打卡、28 天与年度热力图、弹性周期容错与私有 iCloud 同步，无广告无焦虑。',
  alternates: { canonical: 'https://www.talljack.me/youji' },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '有续 Continuo',
  operatingSystem: 'iOS',
  applicationCategory: 'ProductivityApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  url: 'https://www.talljack.me/youji',
  downloadUrl: 'https://apps.apple.com/cn/app/id6785554921',
}

export default function YoujiPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <YoujiLandingClient />
    </>
  )
}
