import type { Metadata } from 'next'
import PinoLandingClient from './PinoLandingClient'

export const metadata: Metadata = {
  title:
    '拾票 Pino — 快捷指令截图秒记、AI 小票识别与极简多币种记账 | Native iOS Bookkeeping',
  description:
    '原生 SwiftUI 打造的 iOS 极简轻记账应用：敲背/操作按钮 2 秒截图秒记、端侧 Apple Vision OCR 小票识别、毛豆漫行用车账单联动、多币种汇率与周期预算复盘、私有 iCloud 同步与免费 JSON/CSV 无锁定导出。',
  alternates: { canonical: 'https://www.talljack.me/pino' },
  openGraph: {
    title: '拾票 Pino — 2-Second Screenshot & AI Receipt Bookkeeping for iOS',
    description:
      'Snap a receipt or screenshot any payment to log expenses in 2 seconds. Multi-currency budgets, RoveDrive EV expense bridge, shareable posters & private iCloud sync.',
    url: 'https://www.talljack.me/pino',
    type: 'website',
    images: [{ url: '/pino/zh/01-home.png', width: 1290, height: 2796 }],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '拾票 Pino',
  operatingSystem: 'iOS, iPadOS',
  applicationCategory: 'FinanceApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  url: 'https://www.talljack.me/pino',
  downloadUrl: 'https://apps.apple.com/app/id6840207236',
}

export default function PinoPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <PinoLandingClient />
    </>
  )
}
