import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('menu-hub')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/menu-hub' },
}

export default function MenuHubPage() {
  return <AppLandingTemplate app={app} />
}
