import type { Metadata } from 'next'
import AppLandingTemplate from '@/components/AppLandingTemplate'
import { getAppBySlug } from '@/data/apps'

const app = getAppBySlug('skill-market')!

export const metadata: Metadata = {
  title: `${app.name} — ${app.tagline}`,
  description: app.description,
  alternates: { canonical: 'https://www.talljack.me/skill-market' },
  openGraph: {
    title: `${app.enName} — Open-Source AI Agent Skills Marketplace & Remote HTTP MCP`,
    description:
      'Discover, preview, batch-install, and connect 226 curated SKILL.md playbooks across 12 categories via zero-install Remote Streamable HTTP MCP.',
    url: 'https://www.talljack.me/skill-market',
    type: 'website',
    images: [{ url: '/skill-market/hero-dark.png', width: 1440, height: 900 }],
  },
}

export default function SkillMarketPage() {
  return <AppLandingTemplate app={app} />
}
