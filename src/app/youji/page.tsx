import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('youji')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/youji' },
}

export default function YoujiPage() {
  return <AppLandingTemplate app={app} />
}
