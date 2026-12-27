import { NextRequest, NextResponse } from 'next/server'
import { queryLtzfOrder, verifyOrderStatusToken } from '@/lib/ltzf'
import { getRedisClient } from '@/lib/redis'
import { sendSnapPasteLicenseEmail } from '@/lib/snappaste-email'
import { isLicenseIssuerConfigured, signLicense } from '@/lib/snappaste-license'
import type { LtzfOrderRecord } from '../create/route'

const noStore = { 'Cache-Control': 'no-store' }

/**
 * Polls a 蓝兔支付 (LTZF) order status for the buyer who created it.
 * Reads Redis first; falls back to LTZF `get_pay_order` at most once every 5s.
 */
export async function GET(req: NextRequest) {
  const orderId = req.nextUrl.searchParams.get('order')?.trim() || ''
  const token = req.nextUrl.searchParams.get('token')?.trim() || ''
  if (
    !/^SP[A-Za-z0-9_-]{8,30}$/.test(orderId) ||
    !verifyOrderStatusToken(orderId, token)
  ) {
    return NextResponse.json(
      { error: '无效的订单查询凭证' },
      { status: 400, headers: noStore }
    )
  }

  const redis = getRedisClient()
  if (!redis || !isLicenseIssuerConfigured()) {
    return NextResponse.json(
      { error: '订单服务暂不可用' },
      { status: 503, headers: noStore }
    )
  }

  const key = `snappaste:order:${orderId}`
  const record = await redis.get<LtzfOrderRecord>(key)
  if (!record) {
    return NextResponse.json(
      { error: '订单已过期或不存在，请重新发起支付' },
      { status: 404, headers: noStore }
    )
  }

  if (record.status === 'paid' && record.licenseKey) {
    return NextResponse.json(
      {
        paid: true,
        licenseKey: record.licenseKey,
        email: record.email,
        orderId,
      },
      { headers: noStore }
    )
  }

  // Fallback active query (throttled to <= 1qps / 5s per LTZF API limit).
  const now = Math.floor(Date.now() / 1000)
  if (!record.lastQueryAt || now - record.lastQueryAt >= 5) {
    const queried = await queryLtzfOrder({
      channel: record.channel,
      outTradeNo: orderId,
    })
    if (queried.paid && Number(queried.totalFee || '68') >= 67.99) {
      const seat =
        record.email ||
        `SnapPaste Pro (${record.channel === 'wxpay' ? 'WeChat' : 'Alipay'})`
      const issuedAt = new Date(record.createdAt * 1000).toISOString()
      const licenseKey = signLicense({ seat, issuedAt, order: orderId })
      const updated: LtzfOrderRecord = {
        ...record,
        status: 'paid',
        paidAt: now,
        orderNo: queried.orderNo || record.orderNo,
        payNo: queried.payNo,
        licenseKey,
      }
      await redis.set(key, updated, { ex: 90 * 24 * 3600 })
      if (record.email) {
        await sendSnapPasteLicenseEmail({
          email: record.email,
          licenseKey,
          orderId,
          isZh: true,
        })
      }
      return NextResponse.json(
        { paid: true, licenseKey, email: record.email, orderId },
        { headers: noStore }
      )
    }
    await redis.set(key, { ...record, lastQueryAt: now }, { ex: 3600 })
  }

  return NextResponse.json({ paid: false, orderId }, { headers: noStore })
}
