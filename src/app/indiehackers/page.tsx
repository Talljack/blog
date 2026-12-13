import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('indiehackers')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/indiehackers' },
}

export default function IndieHackersPage() {
  return <AppLandingTemplate app={app} />
}
