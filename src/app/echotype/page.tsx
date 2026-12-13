import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('echotype')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/echotype' },
}

export default function EchoTypePage() {
  return <AppLandingTemplate app={app} />
}
