import type { Metadata } from 'next'
import AppsDirectoryClient from './AppsDirectoryClient'

export const metadata: Metadata = {
  title: '全部应用 · Apps by Talljack',
  description:
    'Talljack 独立开发的全套原生 iOS / macOS / watchOS 应用与 AI Web 产品：KeyBox、拾票 Pino、毛豆漫行 RoveDrive、日迹 Daytrace、回声英语 EchoWeave、有续、Aimday、Menu Hub、EchoType 与 WhereMyMoney。',
  alternates: {
    canonical: 'https://www.talljack.me/apps',
  },
}

export default function AppsDirectoryPage() {
  return <AppsDirectoryClient />
}
