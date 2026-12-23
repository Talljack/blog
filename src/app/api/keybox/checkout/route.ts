import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      locale?: string
    }
    const isZh = body.locale === 'zh'

    // Optional external MoR payment link (e.g. Creem / Lemon Squeezy)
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

    const origin =
      req.headers.get('origin') ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://www.talljack.me'

    const params = new URLSearchParams()
    params.set('mode', 'payment')
    params.set(
      'success_url',
      `${origin}/keybox/success?session_id={CHECKOUT_SESSION_ID}`
    )
    params.set('cancel_url', `${origin}/keybox#pricing`)
    params.set('allow_promotion_codes', 'true')
    params.set('metadata[product]', 'keybox_mac_lifetime')
    params.set('metadata[plan]', 'keybox.pro.lifetime')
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
        ? '一次买断，永久离线激活（支持最多 3 台 Mac · 无限条目与 iCloud 端到端同步）'
        : 'One-time purchase · Offline Ed25519 license for up to 3 Macs · Unlimited entries & iCloud E2EE sync'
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
