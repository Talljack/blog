import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('snappaste')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/snappaste' },
  openGraph: {
    title: `${app.enName} — Native macOS Clipboard, AI Stamps, Vision OCR & Local MCP`,
    description:
      'Open your clipboard history with ⌥V, search text inside screenshots via offline Vision OCR, auto-stamp AI screenshots, and connect Claude Code / Cursor / Antigravity / Codex via built-in sp CLI & local MCP.',
    url: 'https://www.talljack.me/snappaste',
    type: 'website',
    images: [{ url: '/snappaste/hero-promo.png', width: 1600, height: 900 }],
  },
}

export default function SnapPastePage() {
  return <AppLandingTemplate app={app} />
}
