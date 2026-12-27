import { NextRequest, NextResponse } from 'next/server'
import {
  extractEmailFromRemark,
  isEligibleSnapPasteAfdianOrder,
  queryAfdianOrder,
} from '@/lib/afdian'
import { sendSnapPasteLicenseEmail } from '@/lib/snappaste-email'
import { isLicenseIssuerConfigured, signLicense } from '@/lib/snappaste-license'

const ok = () => NextResponse.json({ ec: 200, em: '' })

/**
 * 爱发电 (Afdian) Webhook endpoint.
 * Always re-verifies the order via Afdian Open API before issuing or emailing a license key.
 * Must return `{ ec: 200, em: "" }` so Afdian stops retrying.
 */
export async function POST(req: NextRequest) {
  const payload = (await req.json().catch(() => null)) as {
    data?: { type?: string; order?: { out_trade_no?: string } }
  } | null
  const outTradeNo = payload?.data?.order?.out_trade_no?.trim()
  if (!outTradeNo || !isLicenseIssuerConfigured()) {
    return ok()
  }

  const verified = await queryAfdianOrder(outTradeNo)
  if (!verified || !isEligibleSnapPasteAfdianOrder(verified)) {
    return ok()
  }

  const email = extractEmailFromRemark(verified.remark)
  const seat = email || `Afdian:${verified.user_id || outTradeNo.slice(-8)}`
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

  return ok()
}
