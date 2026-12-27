import type { Metadata } from 'next'
import RoveLandingClient from './RoveLandingClient'

export const metadata: Metadata = {
  title:
    '毛豆漫行 RoveDrive v1.2 — 特斯拉离线蓝牙钥匙、AI 副驾与暗黑座舱伴侣 | Native Tesla Companion for iOS & Watch',
  description:
    '纯原生 Swift 6 打造的特斯拉伴侣 App：免费 iPhone 与 Apple Watch 独立离线蓝牙钥匙、全数据 AI 副驾（26 类确认控车动作）、多车自动切车、全球 176 国点亮足迹、9:16 轨迹短视频、停放掉电归因、代驾围栏与 16 币种报税导出。',
  alternates: {
    canonical: 'https://www.talljack.me/rove',
  },
  openGraph: {
    title:
      'RoveDrive v1.2 — Free Offline Watch BLE Key, AI Copilot & Dark-Cockpit Telemetry for Tesla',
    description:
      'Native Swift 6 Tesla companion for iOS & Apple Watch: free standalone offline BLE keys, data-grounded AI Copilot with 26 confirmed actions, multi-car auto-switch, 176-country lit footprint, phantom drain breakdown, and tax PDF export.',
    url: 'https://www.talljack.me/rove',
    type: 'website',
    images: [
      { url: '/rove/en/01-footprint-world.png', width: 1290, height: 2796 },
    ],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'RoveDrive (毛豆漫行)',
  softwareVersion: '1.2.0',
  operatingSystem: 'iOS 18+, watchOS',
  applicationCategory: 'NavigationApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  downloadUrl: 'https://apps.apple.com/cn/app/id6812572524',
}

export default function RovePage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <RoveLandingClient />
    </>
  )
}
