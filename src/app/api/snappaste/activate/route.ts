import { NextRequest, NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'
import { rateLimit } from '@/lib/security'
import {
  SNAPPASTE_MAX_DEVICES,
  isLicenseIssuerConfigured,
  isValidDeviceId,
  licenseFingerprint,
  sanitizeModel,
  signActivation,
  verifyLicense,
} from '@/lib/snappaste-license'

const noStore = { 'Cache-Control': 'no-store' }
const limiter = rateLimit({ maxRequests: 30, windowMs: 10 * 60 * 1000 })

type DeviceRecord = { model: string; at: number }

/** Returns true when the Stripe order behind this license was refunded (fully or partially). */
async function isOrderRefunded(order: string): Promise<boolean> {
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(order)) return false
  const res = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(order)}?expand[]=payment_intent.latest_charge`,
    { headers: { Authorization: `Bearer ${stripeKey}` }, cache: 'no-store' }
  )
  if (!res.ok) return false
  const session = (await res.json()) as {
    payment_intent?: {
      latest_charge?: {
        refunded?: boolean
        amount_refunded?: number
        disputed?: boolean
      }
    }
  }
  const charge = session.payment_intent?.latest_charge
  return Boolean(
    charge &&
    (charge.refunded || (charge.amount_refunded ?? 0) > 0 || charge.disputed)
  )
}

/**
 * Activates a SnapPaste Pro license on one Mac (max 2 per license).
 * Body: { licenseKey, deviceId (sha256 hex of a per-app device id), model }.
 * Returns { activationToken } that the app verifies offline from then on.
 */
export async function POST(req: NextRequest) {
  if (!limiter(req).allowed) {
    return NextResponse.json(
      { error: 'rate_limited' },
      { status: 429, headers: noStore }
    )
  }
  const body = (await req.json().catch(() => ({}))) as {
    licenseKey?: unknown
    deviceId?: unknown
    model?: unknown
  }
  const licenseKey =
    typeof body.licenseKey === 'string' ? body.licenseKey.trim() : ''
  const payload = licenseKey ? verifyLicense(licenseKey) : null
  if (!payload) {
    return NextResponse.json(
      { error: 'invalid_license' },
      { status: 400, headers: noStore }
    )
  }
  if (!isValidDeviceId(body.deviceId)) {
    return NextResponse.json(
      { error: 'invalid_device' },
      { status: 400, headers: noStore }
    )
  }
  const redis = getRedisClient()
  if (!redis || !isLicenseIssuerConfigured()) {
    return NextResponse.json(
      { error: 'activation_unavailable' },
      { status: 503, headers: noStore }
    )
  }
  if (payload.order && (await isOrderRefunded(payload.order))) {
    return NextResponse.json(
      { error: 'license_revoked' },
      { status: 403, headers: noStore }
    )
  }

  const deviceId = body.deviceId
  const model = sanitizeModel(body.model)
  const fp = licenseFingerprint(licenseKey)
  const key = `snappaste:act:${fp}`

  const existing = await redis.hget<DeviceRecord>(key, deviceId)
  if (!existing) {
    const count = await redis.hlen(key)
    if (count >= SNAPPASTE_MAX_DEVICES) {
      const all = (await redis.hgetall<Record<string, DeviceRecord>>(key)) || {}
      const devices = Object.values(all).map(d => ({
        model: d.model,
        activatedAt: d.at,
      }))
      return NextResponse.json(
        { error: 'device_limit', maxDevices: SNAPPASTE_MAX_DEVICES, devices },
        { status: 409, headers: noStore }
      )
    }
    await redis.hset(key, {
      [deviceId]: { model, at: Math.floor(Date.now() / 1000) },
    })
  }

  const activationToken = signActivation({ licenseFp: fp, deviceId, model })
  return NextResponse.json(
    {
      activationToken,
      maxDevices: SNAPPASTE_MAX_DEVICES,
      seat: payload.seat ?? 'Pro',
    },
    { headers: noStore }
  )
}
