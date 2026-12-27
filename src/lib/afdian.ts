import crypto from 'node:crypto'

/**
 * 爱发电 (Afdian) Open API helper.
 *
 * Official signing algorithm:
 * `md5(token + "params" + JSON.stringify(params) + "ts" + ts + "user_id" + user_id)` (lowercase hex).
 *
 * Env vars:
 * - AFDIAN_USER_ID: Creator's Afdian user_id (from https://afdian.com/dashboard/dev)
 * - AFDIAN_TOKEN: Creator's Afdian API token
 * - AFDIAN_SNAPPASTE_PLAN_ID (optional): Restrict issuance to a specific plan_id or sku_id
 */

export type AfdianOrder = {
  out_trade_no: string
  user_id?: string
  plan_id?: string
  title?: string
  total_amount: string
  status: number
  remark?: string
  create_time?: number
  sku_detail?: { sku_id?: string; count?: number; name?: string }[]
}

export function getAfdianConfig(): {
  userId: string
  token: string
  planId: string
} | null {
  const userId = process.env.AFDIAN_USER_ID?.trim() || ''
  const token = process.env.AFDIAN_TOKEN?.trim() || ''
  if (!userId || !token) return null
  return {
    userId,
    token,
    planId: process.env.AFDIAN_SNAPPASTE_PLAN_ID?.trim() || '',
  }
}

export function signAfdianRequest(
  userId: string,
  token: string,
  paramsJson: string,
  ts: number
): string {
  const raw = `${token}params${paramsJson}ts${ts}user_id${userId}`
  return crypto.createHash('md5').update(raw, 'utf8').digest('hex')
}

/** Verifies an Afdian order directly against Afdian's servers (never trust raw webhook payload alone). */
export async function queryAfdianOrder(
  outTradeNo: string
): Promise<AfdianOrder | null> {
  const cfg = getAfdianConfig()
  if (!cfg) return null
  const cleanOrder = outTradeNo.trim()
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(cleanOrder)) return null

  const ts = Math.floor(Date.now() / 1000)
  const paramsJson = JSON.stringify({ out_trade_no: cleanOrder })
  const sign = signAfdianRequest(cfg.userId, cfg.token, paramsJson, ts)

  const res = await fetch('https://afdian.com/api/open/query-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: cfg.userId,
      params: paramsJson,
      ts,
      sign,
    }),
    cache: 'no-store',
  })
  if (!res.ok) return null
  const json = (await res.json().catch(() => null)) as {
    ec?: number
    data?: { list?: AfdianOrder[] }
  } | null
  if (!json || json.ec !== 200 || !Array.isArray(json.data?.list)) return null
  return json.data.list.find(o => o.out_trade_no === cleanOrder) || null
}

/** Checks that a verified Afdian order is paid (status === 2) and qualifies for SnapPaste Pro (¥68). */
export function isEligibleSnapPasteAfdianOrder(order: AfdianOrder): boolean {
  if (order.status !== 2) return false
  const amount = Number(order.total_amount || '0')
  if (!Number.isFinite(amount) || amount < 67.99) return false

  const expectedPlan = process.env.AFDIAN_SNAPPASTE_PLAN_ID?.trim()
  if (expectedPlan) {
    const matchesPlan = order.plan_id === expectedPlan
    const matchesSku = Boolean(
      order.sku_detail?.some(s => s.sku_id === expectedPlan)
    )
    if (!matchesPlan && !matchesSku) return false
  }
  return true
}

export function extractEmailFromRemark(remark?: string): string {
  if (!remark) return ''
  const match = remark.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)
  return match ? match[0] : ''
}
