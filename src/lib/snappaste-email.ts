export async function sendSnapPasteLicenseEmail(params: {
  email: string
  licenseKey: string
  orderId: string
  isZh: boolean
}) {
  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey || !params.email.includes('@')) return
  const from =
    process.env.RESEND_FROM_EMAIL || 'SnapPaste <onboarding@resend.dev>'
  const pre = `<pre style="background:#0f172a;color:#c7d2fe;padding:14px;border-radius:10px;word-break:break-all;white-space:pre-wrap;">${params.licenseKey}</pre>`
  const html = params.isZh
    ? `<div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
        <h2>感谢购买 SnapPaste Pro！</h2>
        <p>这是你的激活码，请妥善保存（最多可在 2 台 Mac 上使用）：</p>${pre}
        <ol>
          <li>打开 SnapPaste（或到 <a href="https://www.talljack.me/snappaste">talljack.me/snappaste</a> 下载最新版）</li>
          <li>设置 → 授权与数据 → 粘贴激活码 → 激活（首次激活需要联网）</li>
          <li>换电脑前，在旧 Mac 上点「停用此设备」即可释放名额</li>
        </ol>
        <p style="color:#64748b;font-size:12px;">订单号：${params.orderId} · 帮助与 14 天退款：support@talljack.com</p>
      </div>`
    : `<div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
        <h2>Thank you for buying SnapPaste Pro!</h2>
        <p>Here is your license key (works on up to 2 Macs):</p>${pre}
        <ol>
          <li>Open SnapPaste (or download it at <a href="https://www.talljack.me/snappaste">talljack.me/snappaste</a>)</li>
          <li>Settings → License &amp; Data → paste the key → Activate (needs internet once)</li>
          <li>Moving to a new Mac? Click "Deactivate this Mac" on the old one first</li>
        </ol>
        <p style="color:#64748b;font-size:12px;">Order: ${params.orderId} · Help &amp; 14-day refunds: support@talljack.com</p>
      </div>`
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `snappaste-license-${params.orderId}`,
      },
      body: JSON.stringify({
        from,
        to: [params.email],
        subject: params.isZh
          ? '你的 SnapPaste Pro 激活码'
          : 'Your SnapPaste Pro license key',
        html,
      }),
    })
  } catch {
    // Non-fatal: buyer also sees the key immediately on screen.
  }
}
