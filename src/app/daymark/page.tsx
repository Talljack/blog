import type { Metadata } from 'next'
import DayMarkLandingClient from './DayMarkLandingClient'

export const metadata: Metadata = {
  title:
    '日迹 DayMark — 自动生活时间线、足迹地图与次晨 AI 复盘 | Automatic Life Timeline for iOS',
  description:
    '原生 SwiftUI 打造的自动生活记录应用：无感串联屏幕时间、Apple 健康、出行足迹、停留地点与次晨 AI 复盘，支持双人同行空间与私有 iCloud 本地加密备份。',
  alternates: { canonical: 'https://www.talljack.me/daymark' },
  openGraph: {
    title: '日迹 DayMark — Automatic Life Timeline & Footprint Map for iOS',
    description:
      'Quietly unite daily routes, stays, Apple Health, Screen Time, and next-morning AI recaps—strictly private on-device and iCloud.',
    url: 'https://www.talljack.me/daymark',
    type: 'website',
    images: [{ url: '/daymark/zh-01-timeline.png', width: 1290, height: 2796 }],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '日迹 DayMark',
  operatingSystem: 'iOS',
  applicationCategory: 'LifestyleApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  url: 'https://www.talljack.me/daymark',
  downloadUrl: 'https://apps.apple.com/cn/app/id6840523622',
}

export default function DayMarkPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <DayMarkLandingClient />
    </>
  )
}
