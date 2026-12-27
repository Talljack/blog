import crypto from 'node:crypto'

/**
 * SnapPaste license crypto (server side).
 *
 * - License key:     `SP1.<b64url(payload)>.<b64url(sig)>`, Ed25519 over the ASCII bytes of `<b64url(payload)>`.
 *                    Payload: { product: 'snappaste', edition: 'pro', seat, issuedAt, order? }.
 *                    Must stay byte-compatible with `LicenseStore.verifyToken` in the macOS app.
 * - Activation token: `SPA1.<b64url(payload)>.<b64url(sig)>`, Ed25519 over `SPA1.<b64url(payload)>`
 *                    (domain-separated from license keys). Payload: { lic, dev, model, iat }.
 *
 * The signing key is the 32-byte Ed25519 seed in env SNAPPASTE_LICENSE_SEED_HEX
 * (same key as the app's embedded public key f7ebe93f…042d).
 */

const PKCS8_ED25519_PREFIX = Buffer.from(
  '302e020100300506032b657004220420',
  'hex'
)
export const SNAPPASTE_PUBLIC_KEY_HEX =
  'f7ebe93f4fe4de22e53336e77a22e555441eddab75744d8faec9085dafc7042d'
const SPKI_ED25519_PREFIX = Buffer.from('302a300506032b6570032100', 'hex')

export const SNAPPASTE_MAX_DEVICES = 2

export type SnapPasteLicensePayload = {
  product: string
  edition: string
  seat?: string
  issuedAt?: string
  order?: string
}

export function base64url(buf: Buffer): string {
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function fromBase64url(str: string): Buffer | null {
  if (!/^[A-Za-z0-9_-]*$/.test(str)) return null
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/')
  return Buffer.from(b64 + '='.repeat((4 - (b64.length % 4)) % 4), 'base64')
}

function privateKey(): crypto.KeyObject | null {
  const hex = process.env.SNAPPASTE_LICENSE_SEED_HEX?.trim()
  if (!hex || !/^[0-9a-fA-F]{64}$/.test(hex)) return null
  return crypto.createPrivateKey({
    key: Buffer.concat([PKCS8_ED25519_PREFIX, Buffer.from(hex, 'hex')]),
    format: 'der',
    type: 'pkcs8',
  })
}

const publicKey = crypto.createPublicKey({
  key: Buffer.concat([
    SPKI_ED25519_PREFIX,
    Buffer.from(SNAPPASTE_PUBLIC_KEY_HEX, 'hex'),
  ]),
  format: 'der',
  type: 'spki',
})

/** Local E2E only: allow a throwaway seed off Vercel when SNAPPASTE_ALLOW_TEST_SEED=1. */
const allowTestSeed = () =>
  process.env.VERCEL !== '1' && process.env.SNAPPASTE_ALLOW_TEST_SEED === '1'

function activePublicKey(): crypto.KeyObject {
  const key = allowTestSeed() ? privateKey() : null
  return key ? crypto.createPublicKey(key) : publicKey
}

export function isLicenseIssuerConfigured(): boolean {
  const key = privateKey()
  if (!key) return false
  if (allowTestSeed()) return true
  // Guard against a mismatched seed: it must produce the app's embedded public key.
  const derived = crypto
    .createPublicKey(key)
    .export({ format: 'der', type: 'spki' }) as Buffer
  return (
    derived.subarray(SPKI_ED25519_PREFIX.length).toString('hex') ===
    SNAPPASTE_PUBLIC_KEY_HEX
  )
}

/** Deterministic for a given order: same session → same license key (idempotent success page / email). */
export function signLicense(params: {
  seat: string
  issuedAt: string
  order: string
}): string {
  const key = privateKey()
  if (!key) throw new Error('SNAPPASTE_LICENSE_SEED_HEX is not configured')
  const payload: SnapPasteLicensePayload = {
    product: 'snappaste',
    edition: 'pro',
    seat: params.seat,
    issuedAt: params.issuedAt,
    order: params.order,
  }
  const payloadB64 = base64url(Buffer.from(JSON.stringify(payload), 'utf8'))
  const sig = crypto.sign(null, Buffer.from(payloadB64, 'utf8'), key)
  return `SP1.${payloadB64}.${base64url(sig)}`
}

export function verifyLicense(token: string): SnapPasteLicensePayload | null {
  const parts = token.trim().split('.')
  if (parts.length !== 3 || parts[0] !== 'SP1' || token.length > 2048)
    return null
  const [, payloadB64, sigB64] = parts
  const sig = fromBase64url(sigB64)
  const payloadBuf = fromBase64url(payloadB64)
  if (!sig || !payloadBuf || sig.length !== 64) return null
  if (
    !crypto.verify(
      null,
      Buffer.from(payloadB64, 'utf8'),
      activePublicKey(),
      sig
    )
  )
    return null
  try {
    const payload = JSON.parse(
      payloadBuf.toString('utf8')
    ) as SnapPasteLicensePayload
    if (payload.product !== 'snappaste' || payload.edition !== 'pro')
      return null
    return payload
  } catch {
    return null
  }
}

/** Stable, non-reversible id for a license key (used as the Redis key and inside activation tokens). */
export function licenseFingerprint(token: string): string {
  return crypto
    .createHash('sha256')
    .update(token.trim())
    .digest('hex')
    .slice(0, 32)
}

export function signActivation(params: {
  licenseFp: string
  deviceId: string
  model: string
}): string {
  const key = privateKey()
  if (!key) throw new Error('SNAPPASTE_LICENSE_SEED_HEX is not configured')
  const payload = {
    lic: params.licenseFp,
    dev: params.deviceId,
    model: params.model,
    iat: Math.floor(Date.now() / 1000),
  }
  const payloadB64 = base64url(Buffer.from(JSON.stringify(payload), 'utf8'))
  const sig = crypto.sign(null, Buffer.from(`SPA1.${payloadB64}`, 'utf8'), key)
  return `SPA1.${payloadB64}.${base64url(sig)}`
}

export const isValidDeviceId = (id: unknown): id is string =>
  typeof id === 'string' && /^[a-f0-9]{64}$/.test(id)

export const sanitizeModel = (model: unknown): string =>
  typeof model === 'string'
    ? model.replace(/[^A-Za-z0-9,._ -]/g, '').slice(0, 40) || 'Mac'
    : 'Mac'
