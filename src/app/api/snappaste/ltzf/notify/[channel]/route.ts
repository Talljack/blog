import { NextRequest, NextResponse } from 'next/server'
import { isLtzfChannel, verifyLtzfNotify } from '@/lib/ltzf'
import { getRedisClient } from '@/lib/redis'
import { sendSnapPasteLicenseEmail } from '@/lib/snappaste-email'
import { isLicenseIssuerConfigured, signLicense } from '@/lib/snappaste-license'
import type { LtzfOrderRecord } from '../../create/route'

const MIN_AMOUNT_CNY = 67.99

async function parseNotifyFields(
  req: NextRequest
): Promise<Record<string, string>> {
  const ct = req.headers.get('content-type') || ''
  const raw = await req.text()
  const out: Record<string, string> = {}
  if (ct.includes('application/json')) {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    for (const [k, v] of Object.entries(parsed)) {
      if (v !== null && v !== undefined) out[k] = String(v)
    }
    return out
  }
  const params = new URLSearchParams(raw)
  params.forEach((v, k) => {
    out[k] = v
  })
  return out
}

/**
 * 蓝兔支付 (LTZF) async payment webhook.
 * Must return HTTP 200 with plain text `SUCCESS` once verified and recorded.
 */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ channel: string }> }
) {
  const { channel } = await context.params
  if (!isLtzfChannel(channel)) {
    return new NextResponse('FAIL', { status: 400 })
  }

  let fields: Record<string, string>
  try {
    fields = await parseNotifyFields(req)
  } catch {
    return new NextResponse('FAIL', { status: 400 })
  }

  if (!verifyLtzfNotify(fields, channel)) {
    return new NextResponse('FAIL', { status: 400 })
  }

  if (fields.code !== '0') {
    return new NextResponse('SUCCESS', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    })
  }

  const outTradeNo = fields.out_trade_no?.trim() || ''
  const totalFee = Number(fields.total_fee || '0')
  if (
    !/^SP[A-Za-z0-9_-]{8,30}$/.test(outTradeNo) ||
    !Number.isFinite(totalFee) ||
    totalFee < MIN_AMOUNT_CNY
  ) {
    return new NextResponse('FAIL', { status: 400 })
  }

  const redis = getRedisClient()
  if (!redis || !isLicenseIssuerConfigured()) {
    return new NextResponse('FAIL', { status: 503 })
  }

  const key = `snappaste:order:${outTradeNo}`
  const existing = await redis.get<LtzfOrderRecord>(key)
  if (existing?.status === 'paid' && existing.licenseKey) {
    return new NextResponse('SUCCESS', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    })
  }

  const attachEmail =
    fields.attach && fields.attach.includes('@') ? fields.attach.trim() : ''
  const email = existing?.email || attachEmail
  const seat =
    email || `SnapPaste Pro (${channel === 'wxpay' ? 'WeChat' : 'Alipay'})`
  const issuedAt = new Date(
    (existing?.createdAt || Math.floor(Date.now() / 1000)) * 1000
  ).toISOString()
  const licenseKey = signLicense({ seat, issuedAt, order: outTradeNo })

  const updated: LtzfOrderRecord = {
    channel,
    amount: fields.total_fee || '68.00',
    email,
    status: 'paid',
    createdAt: existing?.createdAt || Math.floor(Date.now() / 1000),
    paidAt: Math.floor(Date.now() / 1000),
    orderNo: fields.order_no || existing?.orderNo,
    payNo: fields.pay_no,
    licenseKey,
  }
  // Keep paid orders for 90 days so buyers can always reload the success view.
  await redis.set(key, updated, { ex: 90 * 24 * 3600 })

  if (email) {
    await sendSnapPasteLicenseEmail({
      email,
      licenseKey,
      orderId: outTradeNo,
      isZh: true,
    })
  }

  return new NextResponse('SUCCESS', {
    status: 200,
    headers: { 'Content-Type': 'text/plain' },
  })
}
