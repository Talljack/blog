import type { Metadata } from 'next'
import AppsDirectoryClient from './AppsDirectoryClient'

export const metadata: Metadata = {
  title: '全部应用 · Apps by Talljack',
  description:
    'Talljack 独立开发的全套原生 iOS / macOS / watchOS 应用与 AI Web 产品：KeyBox、闪贴、小歇、拾票、毛豆漫行、日迹、回声英语、有续、Menu Hub、SkillMarket、EchoType 与 IndieHackers.cv。',
  alternates: {
    canonical: 'https://www.talljack.me/apps',
  },
}

export default function AppsDirectoryPage() {
  return <AppsDirectoryClient />
}
