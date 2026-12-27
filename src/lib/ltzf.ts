import crypto from 'node:crypto'

/**
 * 蓝兔支付 (LTZF) server-side helper for WeChat Pay & Alipay Native QR checkout.
 *
 * Official signing rule:
 * - Only required parameters participate in `sign` (never `sign` itself, never empty values).
 * - Sort keys by ASCII ascending, join as `k=v&...`, append `&key=<MCH_KEY>`, MD5 hex uppercase.
 * - `notify_url` MUST NOT contain query parameters (use path segment `/notify/wxpay` or `/notify/alipay`).
 */

export type LtzfChannel = 'wxpay' | 'alipay'

export function isLtzfChannel(v: unknown): v is LtzfChannel {
  return v === 'wxpay' || v === 'alipay'
}

export type LtzfConfig = {
  mchId: string
  key: string
}

export function getLtzfConfig(channel: LtzfChannel): LtzfConfig | null {
  if (channel === 'wxpay') {
    const mchId = (
      process.env.LTZF_WX_MCH_ID ||
      process.env.LTZF_MCH_ID ||
      ''
    ).trim()
    const key = (process.env.LTZF_WX_KEY || process.env.LTZF_KEY || '').trim()
    return mchId && key ? { mchId, key } : null
  }
  const mchId = (process.env.LTZF_ALI_MCH_ID || '').trim()
  const key = (process.env.LTZF_ALI_KEY || '').trim()
  return mchId && key ? { mchId, key } : null
}

export function signLtzf(params: Record<string, string>, key: string): string {
  const keys = Object.keys(params)
    .filter(k => k !== 'sign' && params[k] !== undefined && params[k] !== '')
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
  const raw = keys.map(k => `${k}=${params[k]}`).join('&') + `&key=${key}`
  return crypto
    .createHash('md5')
    .update(raw, 'utf8')
    .digest('hex')
    .toUpperCase()
}

export function verifyLtzfNotify(
  fields: Record<string, string>,
  channel: LtzfChannel
): boolean {
  const cfg = getLtzfConfig(channel)
  if (!cfg) return false
  const received = (fields.sign || '').trim().toUpperCase()
  if (!/^[A-F0-9]{32}$/.test(received)) return false
  if (fields.mch_id && fields.mch_id !== cfg.mchId) return false

  // Official LTZF notify required fields that participate in sign
  const signPayload: Record<string, string> = {}
  for (const k of [
    'code',
    'timestamp',
    'mch_id',
    'order_no',
    'out_trade_no',
    'pay_no',
    'total_fee',
  ]) {
    if (fields[k]) signPayload[k] = fields[k]
  }
  const expected = signLtzf(signPayload, cfg.key)
  return crypto.timingSafeEqual(
    Buffer.from(received, 'utf8'),
    Buffer.from(expected, 'utf8')
  )
}

export async function createLtzfNativeOrder(params: {
  channel: LtzfChannel
  outTradeNo: string
  totalFee: string
  body: string
  notifyUrl: string
  attach?: string
}): Promise<{ qrcodeUrl: string; codeUrl?: string; orderNo?: string }> {
  const cfg = getLtzfConfig(params.channel)
  if (!cfg) {
    throw new Error(`LTZF ${params.channel} is not configured`)
  }
  const timestamp = String(Math.floor(Date.now() / 1000))
  const requiredFields: Record<string, string> = {
    mch_id: cfg.mchId,
    out_trade_no: params.outTradeNo,
    total_fee: params.totalFee,
    body: params.body,
    timestamp,
    notify_url: params.notifyUrl,
  }
  const sign = signLtzf(requiredFields, cfg.key)

  const form = new URLSearchParams({ ...requiredFields, sign })
  if (params.attach) form.set('attach', params.attach)
  if (params.channel === 'wxpay') {
    form.set('time_expire', '10m')
  } else {
    form.set('type', 'qrcode_url')
  }

  const endpoint =
    params.channel === 'wxpay'
      ? 'https://api.ltzf.cn/api/wxpay/native'
      : 'https://api.ltzf.cn/api/alipay/native'

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
    cache: 'no-store',
  })
  const json = (await res.json().catch(() => null)) as {
    code?: number
    msg?: string
    data?: {
      QRcode_url?: string
      qrcode_url?: string
      code_url?: string
      order_no?: string
    }
  } | null

  if (!res.ok || !json || json.code !== 0 || !json.data) {
    throw new Error(json?.msg || `LTZF order creation failed (${res.status})`)
  }
  const qrcodeUrl = json.data.QRcode_url || json.data.qrcode_url || ''
  if (!qrcodeUrl) {
    throw new Error('LTZF did not return a QR code URL')
  }
  return {
    qrcodeUrl,
    codeUrl: json.data.code_url,
    orderNo: json.data.order_no,
  }
}

export async function queryLtzfOrder(params: {
  channel: LtzfChannel
  outTradeNo: string
}): Promise<{
  paid: boolean
  orderNo?: string
  payNo?: string
  totalFee?: string
}> {
  const cfg = getLtzfConfig(params.channel)
  if (!cfg) return { paid: false }
  const timestamp = String(Math.floor(Date.now() / 1000))
  const requiredFields: Record<string, string> = {
    mch_id: cfg.mchId,
    out_trade_no: params.outTradeNo,
    timestamp,
  }
  const sign = signLtzf(requiredFields, cfg.key)
  const form = new URLSearchParams({ ...requiredFields, sign })
  const endpoint =
    params.channel === 'wxpay'
      ? 'https://api.ltzf.cn/api/wxpay/get_pay_order'
      : 'https://api.ltzf.cn/api/alipay/get_pay_order'

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
    cache: 'no-store',
  })
  const json = (await res.json().catch(() => null)) as {
    code?: number
    data?: {
      pay_status?: number | string
      order_no?: string
      pay_no?: string
      total_fee?: string
    }
  } | null
  if (!res.ok || !json || json.code !== 0 || !json.data) {
    return { paid: false }
  }
  return {
    paid: Number(json.data.pay_status) === 1,
    orderNo: json.data.order_no,
    payNo: json.data.pay_no,
    totalFee: json.data.total_fee,
  }
}

/** HMAC token binding a buyer's polling session to their own out_trade_no (prevents order enumeration). */
export function signOrderStatusToken(outTradeNo: string): string {
  const secret =
    process.env.SNAPPASTE_LICENSE_SEED_HEX?.trim() ||
    process.env.LTZF_WX_KEY?.trim() ||
    process.env.LTZF_ALI_KEY?.trim() ||
    ''
  if (!secret) throw new Error('Order status signing secret is not configured')
  return crypto
    .createHmac('sha256', secret)
    .update(`snappaste-ltzf-status:${outTradeNo}`)
    .digest('hex')
    .slice(0, 32)
}

export function verifyOrderStatusToken(
  outTradeNo: string,
  token: string
): boolean {
  if (!/^[a-f0-9]{32}$/.test(token)) return false
  try {
    const expected = signOrderStatusToken(outTradeNo)
    return crypto.timingSafeEqual(
      Buffer.from(token, 'utf8'),
      Buffer.from(expected, 'utf8')
    )
  } catch {
    return false
  }
}
