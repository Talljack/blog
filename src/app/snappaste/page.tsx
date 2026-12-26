import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('snappaste')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/snappaste' },
  openGraph: {
    title: `${app.enName} — Clipboard history for macOS with AI screenshot stamps`,
    description:
      'Open your clipboard history with ⌥V, paste straight back into the previous app, and get a model + effort footer on screenshots taken in AI tools. Local only, secrets skipped.',
    url: 'https://www.talljack.me/snappaste',
    type: 'website',
    images: [{ url: '/snappaste/shelf.png', width: 2612, height: 752 }],
  },
}

export default function SnapPastePage() {
  return <AppLandingTemplate app={app} />
}
