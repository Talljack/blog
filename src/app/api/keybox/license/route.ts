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
  privateKeyPem: string
): string {
  const payloadObj = {
    e: email.trim(),
    i: Math.floor(Date.now() / 1000),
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

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')?.trim()
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return NextResponse.json(
      { error: 'Missing or invalid session_id' },
      { status: 400 }
    )
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY
  const privPem = process.env.KEYBOX_LICENSE_PRIVATE_KEY_PEM
  if (!stripeKey || !privPem) {
    return NextResponse.json(
      { error: 'License issuer is not configured yet' },
      { status: 503 }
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
      { status: 404 }
    )
  }

  const session = (await res.json()) as {
    id: string
    payment_status?: string
    metadata?: Record<string, string>
    customer_details?: { email?: string }
  }

  if (session.payment_status !== 'paid') {
    return NextResponse.json(
      { error: 'Payment has not completed yet' },
      { status: 402 }
    )
  }
  if (session.metadata?.product !== 'keybox_mac_lifetime') {
    return NextResponse.json(
      { error: 'Invalid product for KeyBox license' },
      { status: 400 }
    )
  }

  const email = session.customer_details?.email || 'customer@keybox.local'
  const plan = session.metadata?.plan || 'keybox.pro.lifetime'
  const licenseKey = signKeyBoxLicense(email, plan, session.id, privPem)

  return NextResponse.json({
    licenseKey,
    email,
    plan,
    orderId: session.id,
  })
}
