import { NextRequest, NextResponse } from 'next/server'
import {
  extractEmailFromRemark,
  getAfdianConfig,
  isEligibleSnapPasteAfdianOrder,
  queryAfdianOrder,
} from '@/lib/afdian'
import { rateLimit } from '@/lib/security'
import { sendSnapPasteLicenseEmail } from '@/lib/snappaste-email'
import { isLicenseIssuerConfigured, signLicense } from '@/lib/snappaste-license'

const noStore = { 'Cache-Control': 'no-store' }
const limiter = rateLimit({ maxRequests: 20, windowMs: 10 * 60 * 1000 })

/**
 * Self-service license claim for 爱发电 (Afdian) buyers.
 * GET /api/snappaste/afdian/claim?order=<out_trade_no>
 * Verifies the order directly with Afdian Open API and returns the deterministic SP1. key.
 */
export async function GET(req: NextRequest) {
  if (!limiter(req).allowed) {
    return NextResponse.json(
      { error: '请求过于频繁，请稍后再试' },
      { status: 429, headers: noStore }
    )
  }

  const orderId = req.nextUrl.searchParams.get('order')?.trim() || ''
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(orderId)) {
    return NextResponse.json(
      { error: '请输入正确的爱发电订单号' },
      { status: 400, headers: noStore }
    )
  }

  if (!getAfdianConfig() || !isLicenseIssuerConfigured()) {
    return NextResponse.json(
      {
        error:
          '爱发电自助领码通道正在配置中，请发邮件至 support@talljack.com 获取激活码',
      },
      { status: 503, headers: noStore }
    )
  }

  const verified = await queryAfdianOrder(orderId)
  if (!verified) {
    return NextResponse.json(
      { error: '未查到该爱发电订单，请核对订单号后重试' },
      { status: 404, headers: noStore }
    )
  }
  if (!isEligibleSnapPasteAfdianOrder(verified)) {
    return NextResponse.json(
      { error: '该订单尚未支付完成或金额不符合 SnapPaste Pro（¥68）' },
      { status: 402, headers: noStore }
    )
  }

  const email = extractEmailFromRemark(verified.remark)
  const seat = email || `Afdian:${verified.user_id || orderId.slice(-8)}`
  const issuedAt = new Date(
    (verified.create_time || Math.floor(Date.now() / 1000)) * 1000
  ).toISOString()
  const licenseKey = signLicense({
    seat,
    issuedAt,
    order: `afdian_${verified.out_trade_no}`,
  })

  if (email) {
    await sendSnapPasteLicenseEmail({
      email,
      licenseKey,
      orderId: verified.out_trade_no,
      isZh: true,
    })
  }

  return NextResponse.json(
    { licenseKey, email, orderId: verified.out_trade_no },
    { headers: noStore }
  )
}
