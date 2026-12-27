import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import {
  createLtzfNativeOrder,
  getLtzfConfig,
  isLtzfChannel,
  signOrderStatusToken,
} from '@/lib/ltzf'
import { getRedisClient } from '@/lib/redis'
import { rateLimit } from '@/lib/security'
import { isLicenseIssuerConfigured } from '@/lib/snappaste-license'

const noStore = { 'Cache-Control': 'no-store' }
const limiter = rateLimit({ maxRequests: 15, windowMs: 10 * 60 * 1000 })
const PRICE_CNY = '68.00'

export type LtzfOrderRecord = {
  channel: 'wxpay' | 'alipay'
  amount: string
  email: string
  status: 'pending' | 'paid'
  createdAt: number
  lastQueryAt?: number
  paidAt?: number
  orderNo?: string
  payNo?: string
  licenseKey?: string
}

/** Creates a 蓝兔支付 (LTZF) WeChat or Alipay Native QR order for SnapPaste Pro (¥68 lifetime). */
export async function POST(req: NextRequest) {
  if (!limiter(req).allowed) {
    return NextResponse.json(
      { error: '请求过于频繁，请稍后再试' },
      { status: 429, headers: noStore }
    )
  }

  const body = (await req.json().catch(() => ({}))) as {
    channel?: unknown
    email?: unknown
  }
  const channel = body.channel
  if (!isLtzfChannel(channel)) {
    return NextResponse.json(
      { error: '不支持的支付方式' },
      { status: 400, headers: noStore }
    )
  }

  const channelLabel = channel === 'wxpay' ? '微信扫码' : '支付宝扫码'
  if (!getLtzfConfig(channel) || !isLicenseIssuerConfigured()) {
    return NextResponse.json(
      {
        error: `${channelLabel}通道正在配置中，请先使用刷卡 / Apple Pay 付款，或联系 support@talljack.com`,
      },
      { status: 503, headers: noStore }
    )
  }

  const redis = getRedisClient()
  if (!redis) {
    return NextResponse.json(
      { error: '订单服务暂不可用，请稍后重试' },
      { status: 503, headers: noStore }
    )
  }

  const rawEmail = typeof body.email === 'string' ? body.email.trim() : ''
  const email =
    rawEmail.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)
      ? rawEmail
      : ''

  const outTradeNo = `SP${Date.now()}${crypto.randomBytes(3).toString('hex').toUpperCase()}`
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.talljack.me'
  ).replace(/\/$/, '')
  // LTZF forbids query strings in notify_url; channel is passed as a path segment.
  const notifyUrl = `${siteUrl}/api/snappaste/ltzf/notify/${channel}`

  try {
    const order = await createLtzfNativeOrder({
      channel,
      outTradeNo,
      totalFee: PRICE_CNY,
      body: 'SnapPaste Pro 终身买断（最多 2 台 Mac）',
      notifyUrl,
      attach: email || 'snappaste_pro',
    })

    const record: LtzfOrderRecord = {
      channel,
      amount: PRICE_CNY,
      email,
      status: 'pending',
      createdAt: Math.floor(Date.now() / 1000),
      orderNo: order.orderNo,
    }
    await redis.set(`snappaste:order:${outTradeNo}`, record, { ex: 3600 })

    return NextResponse.json(
      {
        orderId: outTradeNo,
        statusToken: signOrderStatusToken(outTradeNo),
        qrcodeUrl: order.qrcodeUrl,
        amount: PRICE_CNY,
        channel,
      },
      { headers: noStore }
    )
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : `${channelLabel}下单失败，请稍后重试`,
      },
      { status: 502, headers: noStore }
    )
  }
}
