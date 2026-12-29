import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('risesip')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/risesip' },
  openGraph: {
    title: `${app.enName} — Anti-Sedentary & Water Rhythm on Apple Watch`,
    description:
      'Break desk sitting effortlessly on Apple Watch with custom stand/water rules, wrist-only haptics that bypass unlocked iPhones, Apple Health auto-deferral, and a one-time buyout.',
    url: 'https://www.talljack.me/risesip',
    type: 'website',
    images: [{ url: '/risesip/hero-bento.png', width: 2400, height: 1350 }],
  },
}

export default function RiseSipPage() {
  return <AppLandingTemplate app={app} />
}
