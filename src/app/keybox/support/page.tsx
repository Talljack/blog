import type { Metadata } from 'next'

import KeyBoxGuideClient from './KeyBoxGuideClient'

export const metadata: Metadata = {
  title: 'KeyBox Developer Quickstart & Guide · 快速接入与日常开发使用手册',
  description:
    '3-minute macOS & AI Agent zero-plaintext onboarding handbook: kb setup, .keybox.toml, kb guard pre-commit protection, ⌥K autofill, 2FA, iOS sync, and Vercel/Cloudflare secret push.',
}

export default function Page() {
  return <KeyBoxGuideClient />
}
