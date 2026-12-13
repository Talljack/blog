import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('daytrace')!

export const metadata: Metadata = {
  title: `${app.name} (Daymark) — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/daytrace' },
}

export default function DaymarkPage() {
  return <AppLandingTemplate app={app} />
}
