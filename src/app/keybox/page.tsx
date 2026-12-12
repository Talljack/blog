import type { Metadata } from 'next'
import KeyBoxLandingClient from './KeyBoxLandingClient'

export const metadata: Metadata = {
  title:
    'KeyBox — 零云端明文本地密码、2FA 验证器与 AI 密钥保险库 | Local Vault for macOS & iOS',
  description:
    '纯本地 AES-256-GCM 加密保险库：免浏览器插件自动填充与 Passkeys、内置标准 2FA 身份验证器（兼容 Stripe / GitHub）、Apple Wallet 质感银行卡、AI Agent 零明文 CLI/MCP 代理、Mac ↔ iPhone 端到端加密同步与通用 CSV 零锁定迁移。',
  alternates: {
    canonical: 'https://www.talljack.me/keybox',
  },
  openGraph: {
    title:
      'KeyBox — Zero-Cloud Local Password, 2FA Authenticator & AI Secrets Vault',
    description:
      'AES-256-GCM local-first vault for macOS & iOS: zero-plugin AutoFill & Passkeys, built-in 2FA TOTP Authenticator, Wallet bank cards, AI Agent zero-plaintext CLI/MCP, and E2EE sync.',
    url: 'https://www.talljack.me/keybox',
    type: 'website',
    images: [{ url: '/keybox/zh/01_vault.png', width: 1290, height: 2796 }],
  },
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'KeyBox',
  operatingSystem: 'macOS, iOS',
  applicationCategory: 'SecurityApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  url: 'https://www.talljack.me/keybox',
}

export default function KeyBoxPage() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <KeyBoxLandingClient />
    </>
  )
}
