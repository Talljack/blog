import { NextRequest, NextResponse } from 'next/server'

const ALLOWED_ORIGINS = new Set([
  'https://www.talljack.me',
  'https://talljack.me',
  'http://localhost:3000',
])

function resolveSafeOrigin(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (configured && ALLOWED_ORIGINS.has(configured)) return configured
  const headerOrigin = req.headers.get('origin')?.replace(/\/$/, '')
  if (headerOrigin && ALLOWED_ORIGINS.has(headerOrigin)) return headerOrigin
  return 'https://www.talljack.me'
}

/** Creates a Stripe Checkout session for SnapPaste Pro (lifetime, 2 Macs). ¥68 CNY or $9.99 USD. */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { currency?: string }
    const isCny = body.currency !== 'usd'

    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (!stripeKey) {
      return NextResponse.json(
        {
          error: isCny
            ? '支付通道正在配置中，请稍后重试或联系 support@talljack.com'
            : 'Checkout is being configured. Please try again shortly or contact support@talljack.com',
        },
        { status: 503 }
      )
    }

    const origin = resolveSafeOrigin(req)
    const lang = isCny ? 'zh' : 'en'
    const params = new URLSearchParams()
    params.set('mode', 'payment')
    params.set(
      'success_url',
      `${origin}/snappaste/success?session_id={CHECKOUT_SESSION_ID}&lang=${lang}`
    )
    params.set('cancel_url', `${origin}/snappaste#buy`)
    params.set('allow_promotion_codes', 'true')
    params.set('metadata[product]', 'snappaste_mac_lifetime')
    params.set('metadata[lang]', lang)
    params.set(
      'payment_intent_data[metadata][product]',
      'snappaste_mac_lifetime'
    )
    params.set('line_items[0][quantity]', '1')
    params.set('line_items[0][price_data][currency]', isCny ? 'cny' : 'usd')
    params.set('line_items[0][price_data][unit_amount]', isCny ? '6800' : '999')
    params.set(
      'line_items[0][price_data][product_data][name]',
      'SnapPaste Pro for macOS (Lifetime)'
    )
    params.set(
      'line_items[0][price_data][product_data][description]',
      isCny
        ? '终身买断激活码，最多 2 台 Mac，历史上限 50 / 100 / 200 条可选'
        : 'Lifetime license for up to 2 Macs · 50 / 100 / 200 item history'
    )

    // Payment methods follow the Stripe Dashboard configuration (cards, Apple Pay, and
    // WeChat Pay / Alipay once enabled), so no payment_method_types are hard-coded here.
    const stripeRes = await fetch(
      'https://api.stripe.com/v1/checkout/sessions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${stripeKey}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      }
    )
    const data = (await stripeRes.json()) as {
      url?: string
      error?: { message?: string }
    }
    if (!stripeRes.ok || !data.url) {
      return NextResponse.json(
        { error: data.error?.message || 'Failed to create checkout session' },
        { status: 502 }
      )
    }
    return NextResponse.json({ url: data.url })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Checkout error' },
      { status: 500 }
    )
  }
}
