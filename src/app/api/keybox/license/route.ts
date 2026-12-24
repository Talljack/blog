import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

function base64url(buf: Buffer): string {
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function signKeyBoxLicense(
  email: string,
  plan: string,
  nonce: string,
  issuedAt: number,
  privateKeyPem: string
): string {
  const payloadObj = {
    e: email.trim(),
    i: issuedAt,
    n: nonce,
    p: plan,
  }
  const payloadB64 = base64url(Buffer.from(JSON.stringify(payloadObj), 'utf8'))
  const message = Buffer.from(`KBX1.${payloadB64}`, 'utf8')
  const normalizedPem = privateKeyPem.replace(/\\n/g, '\n')
  const signature = crypto.sign(
    null,
    message,
    crypto.createPrivateKey(normalizedPem)
  )
  return `KBX1.${payloadB64}.${base64url(signature)}`
}

async function sendReceiptEmailIdempotent(params: {
  email: string
  licenseKey: string
  sessionId: string
  isZh: boolean
}) {
  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey || !params.email.includes('@')) return

  const from = process.env.RESEND_FROM_EMAIL || 'KeyBox <onboarding@resend.dev>'
  const subject = params.isZh
    ? '你的 KeyBox Pro for macOS 终身离线激活码'
    : 'Your KeyBox Pro for macOS Lifetime License Key'
  const html = params.isZh
    ? `<div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
        <h2>感谢购买 KeyBox Pro for macOS！</h2>
        <p>以下是你的专属 Ed25519 离线激活码（请妥善保存，支持换机离线激活）：</p>
        <pre style="background:#0f172a;color:#bfdbfe;padding:14px;border-radius:10px;word-break:break-all;white-space:pre-wrap;">${params.licenseKey}</pre>
        <ol>
          <li>打开 Mac 上的 KeyBox（或前往 <a href="https://www.talljack.me/keybox">talljack.me/keybox</a> 下载最新版 DMG）</li>
          <li>进入「设置」→「KeyBox Pro」→「激活 / 升级 Pro」</li>
          <li>粘贴上方激活码点击「立即激活」即可永久解锁</li>
        </ol>
        <p style="color:#64748b;font-size:12px;">订单号：${params.sessionId} · 如需帮助或 14 天退款请联系 yugang.cao12@gmail.com</p>
      </div>`
    : `<div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
        <h2>Thank you for purchasing KeyBox Pro for macOS!</h2>
        <p>Here is your offline Ed25519 license key (keep this email for future Mac setups):</p>
        <pre style="background:#0f172a;color:#bfdbfe;padding:14px;border-radius:10px;word-break:break-all;white-space:pre-wrap;">${params.licenseKey}</pre>
        <ol>
          <li>Open KeyBox on your Mac (or download the latest notarized DMG at <a href="https://www.talljack.me/keybox">talljack.me/keybox</a>)</li>
          <li>Go to Settings → KeyBox Pro → Upgrade / Activate</li>
          <li>Paste the license key above and click Activate</li>
        </ol>
        <p style="color:#64748b;font-size:12px;">Order ID: ${params.sessionId} · Support & 14-day refunds: yugang.cao12@gmail.com</p>
      </div>`

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `keybox-license-${params.sessionId}`,
      },
      body: JSON.stringify({
        from,
        to: [params.email],
        subject,
        html,
      }),
    })
  } catch {
    // Non-fatal: buyer still gets the key directly on the success page
  }
}

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')?.trim()
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return NextResponse.json(
      { error: 'Missing or invalid session_id' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY
  const privPem = process.env.KEYBOX_LICENSE_PRIVATE_KEY_PEM
  if (!stripeKey || !privPem) {
    return NextResponse.json(
      { error: 'License issuer is not configured yet' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const res = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
    {
      headers: { Authorization: `Bearer ${stripeKey}` },
      cache: 'no-store',
    }
  )
  if (!res.ok) {
    return NextResponse.json(
      { error: 'Unable to verify payment session' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const session = (await res.json()) as {
    id: string
    created?: number
    payment_status?: string
    metadata?: Record<string, string>
    customer_details?: { email?: string }
  }

  if (session.payment_status !== 'paid') {
    return NextResponse.json(
      { error: 'Payment has not completed yet' },
      { status: 402, headers: { 'Cache-Control': 'no-store' } }
    )
  }
  if (session.metadata?.product !== 'keybox_mac_lifetime') {
    return NextResponse.json(
      { error: 'Invalid product for KeyBox license' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const email = session.customer_details?.email || 'customer@keybox.local'
  const plan = session.metadata?.plan || 'keybox.pro.lifetime'
  const issuedAt = session.created || Math.floor(Date.now() / 1000)
  const licenseKey = signKeyBoxLicense(
    email,
    plan,
    session.id,
    issuedAt,
    privPem
  )
  const isZh = session.metadata?.lang === 'zh'

  await sendReceiptEmailIdempotent({
    email,
    licenseKey,
    sessionId: session.id,
    isZh,
  })

  return NextResponse.json(
    {
      licenseKey,
      email,
      plan,
      orderId: session.id,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
