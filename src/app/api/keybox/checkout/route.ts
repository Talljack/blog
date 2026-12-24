import { NextRequest, NextResponse } from 'next/server'

const ALLOWED_ORIGINS = new Set([
  'https://www.talljack.me',
  'https://talljack.me',
  'http://localhost:3000',
])

function resolveSafeOrigin(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (configured && ALLOWED_ORIGINS.has(configured)) {
    return configured
  }
  const headerOrigin = req.headers.get('origin')?.replace(/\/$/, '')
  if (headerOrigin && ALLOWED_ORIGINS.has(headerOrigin)) {
    return headerOrigin
  }
  return 'https://www.talljack.me'
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      locale?: string
    }
    const isZh = body.locale === 'zh'

    const externalCheckoutUrl = process.env.NEXT_PUBLIC_KEYBOX_CHECKOUT_URL
    if (externalCheckoutUrl) {
      return NextResponse.json({ url: externalCheckoutUrl })
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (!stripeKey) {
      return NextResponse.json(
        {
          error: isZh
            ? '支付通道正在配置中，请稍后重试或联系 yugang.cao12@gmail.com'
            : 'Checkout is being configured. Please try again shortly or contact yugang.cao12@gmail.com',
        },
        { status: 503 }
      )
    }

    const origin = resolveSafeOrigin(req)

    const params = new URLSearchParams()
    params.set('mode', 'payment')
    params.set(
      'success_url',
      `${origin}/keybox/success?session_id={CHECKOUT_SESSION_ID}&lang=${isZh ? 'zh' : 'en'}`
    )
    params.set('cancel_url', `${origin}/keybox#pricing`)
    params.set('allow_promotion_codes', 'true')
    params.set('metadata[product]', 'keybox_mac_lifetime')
    params.set('metadata[plan]', 'keybox.pro.lifetime')
    params.set('metadata[lang]', isZh ? 'zh' : 'en')
    params.set('line_items[0][quantity]', '1')
    params.set('line_items[0][price_data][currency]', isZh ? 'cny' : 'usd')
    params.set('line_items[0][price_data][unit_amount]', isZh ? '6800' : '999')
    params.set(
      'line_items[0][price_data][product_data][name]',
      'KeyBox Pro for macOS (Lifetime License)'
    )
    params.set(
      'line_items[0][price_data][product_data][description]',
      isZh
        ? 'Mac 官网独立终身买断离线激活码（Ed25519 验签，与 iOS App Store 内购分开计费）'
        : 'Standalone macOS Lifetime Offline Ed25519 License (billed separately from iOS App Store)'
    )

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
