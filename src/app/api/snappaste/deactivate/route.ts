import { NextRequest, NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'
import { rateLimit } from '@/lib/security'
import {
  isValidDeviceId,
  licenseFingerprint,
  verifyLicense,
} from '@/lib/snappaste-license'

const noStore = { 'Cache-Control': 'no-store' }
const limiter = rateLimit({ maxRequests: 30, windowMs: 10 * 60 * 1000 })

/** Frees this Mac's activation slot. Body: { licenseKey, deviceId }. */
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
  }
  const licenseKey =
    typeof body.licenseKey === 'string' ? body.licenseKey.trim() : ''
  if (!licenseKey || !verifyLicense(licenseKey)) {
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
  if (!redis) {
    return NextResponse.json(
      { error: 'activation_unavailable' },
      { status: 503, headers: noStore }
    )
  }
  const removed = await redis.hdel(
    `snappaste:act:${licenseFingerprint(licenseKey)}`,
    body.deviceId
  )
  return NextResponse.json(
    { ok: true, removed: removed > 0 },
    { headers: noStore }
  )
}
