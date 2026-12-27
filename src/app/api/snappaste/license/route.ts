import { NextRequest, NextResponse } from 'next/server'
import { sendSnapPasteLicenseEmail } from '@/lib/snappaste-email'
import { isLicenseIssuerConfigured, signLicense } from '@/lib/snappaste-license'

const noStore = { 'Cache-Control': 'no-store' }

/** Issues the SnapPaste Pro license key for a paid Stripe Checkout session (idempotent per session). */
export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')?.trim()
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return NextResponse.json(
      { error: 'Missing or invalid session_id' },
      { status: 400, headers: noStore }
    )
  }
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey || !isLicenseIssuerConfigured()) {
    return NextResponse.json(
      { error: 'License issuer is not configured yet' },
      { status: 503, headers: noStore }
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
      { status: 404, headers: noStore }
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
      { status: 402, headers: noStore }
    )
  }
  if (session.metadata?.product !== 'snappaste_mac_lifetime') {
    return NextResponse.json(
      { error: 'Invalid product for SnapPaste license' },
      { status: 400, headers: noStore }
    )
  }

  const email = session.customer_details?.email || 'SnapPaste Pro'
  const issuedAt = new Date(
    (session.created || Math.floor(Date.now() / 1000)) * 1000
  ).toISOString()
  const licenseKey = signLicense({ seat: email, issuedAt, order: session.id })
  const isZh = session.metadata?.lang !== 'en'
  await sendSnapPasteLicenseEmail({
    email,
    licenseKey,
    orderId: session.id,
    isZh,
  })

  return NextResponse.json(
    { licenseKey, email, orderId: session.id },
    { headers: noStore }
  )
}
