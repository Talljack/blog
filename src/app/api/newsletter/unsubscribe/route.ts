import { NextRequest } from 'next/server'
import { siteConfig } from '@/lib/config'
import { getRedisClient } from '@/lib/redis'

export async function GET(request: NextRequest) {
  try {
    const redis = getRedisClient()
    if (!redis) {
      return new Response('订阅存储服务暂未配置', { status: 503 })
    }
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')

    if (!token) {
      return new Response(
        `
        <html>
          <head>
            <title>取消订阅 - 缺少参数</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 100px auto; padding: 20px; text-align: center; }
              .error { color: #dc3545; }
            </style>
          </head>
          <body>
            <h1 class="error">❌ 无效的取消订阅链接</h1>
            <p>链接可能已过期或无效。如需取消订阅，请联系我们。</p>
          </body>
        </html>
        `,
        { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      )
    }

    // 查找所有订阅者，找到匹配token的用户
    const allEmails = await redis.smembers('newsletter:emails')
    let userEmail = null

    for (const email of allEmails) {
      try {
        const subscriberKey = `newsletter:subscriber:${email}`
        const dataStr = await redis.get(subscriberKey)
        if (dataStr) {
          let data
          if (typeof dataStr === 'string') {
            data = JSON.parse(dataStr)
          } else {
            data = dataStr as any // Already an object from Upstash
          }
          if (data.unsubscribeToken === token) {
            userEmail = email
            break
          }
        }
      } catch (e) {
        // Skip invalid data
        continue
      }
    }

    if (!userEmail) {
      return new Response(
        `
        <html>
          <head>
            <title>取消订阅 - 未找到记录</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 100px auto; padding: 20px; text-align: center; }
              .error { color: #dc3545; }
            </style>
          </head>
          <body>
            <h1 class="error">❌ 订阅记录未找到</h1>
            <p>您可能已经取消过订阅，或者链接已经失效。</p>
          </body>
        </html>
        `,
        { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      )
    }

    // 删除订阅记录
    const subscriberKey = `newsletter:subscriber:${userEmail}`
    await redis.del(subscriberKey)
    await redis.srem('newsletter:emails', userEmail)
    await redis.decr('newsletter:count')

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
    ).replace(/\/$/, '')

    return new Response(
      `
      <html>
        <head>
          <title>取消订阅成功 · Talljack</title>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              max-width: 560px;
              margin: 80px auto;
              padding: 20px;
              text-align: center;
              line-height: 1.65;
              background: #faf9f5;
              color: #1c1917;
            }
            .container {
              background: #ffffff;
              padding: 36px 28px;
              border-radius: 14px;
              border: 1px solid #e7e5e4;
            }
            .eyebrow {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 12px;
              letter-spacing: 0.14em;
              color: #78716c;
              margin-bottom: 12px;
            }
            h1 { margin: 0 0 12px; font-size: 22px; color: #1c1917; }
            p { color: #57534e; font-size: 14px; margin: 8px 0; }
            .btn {
              display: inline-block;
              padding: 10px 20px;
              margin: 18px 6px 0;
              text-decoration: none;
              border-radius: 8px;
              font-weight: 500;
              font-size: 14px;
            }
            .btn-primary { background: #1c1917; color: #bef264; }
            .btn-secondary { background: #f5f5f4; color: #1c1917; border: 1px solid #e7e5e4; }
            .email { color: #78716c; font-size: 12px; margin-top: 22px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="eyebrow">&gt;_ TALLJACK / NEWSLETTER</div>
            <h1>已取消订阅</h1>
            <p>不会再向你发送新文章邮件。之后如果想重新订阅，随时可以在博客底部重新填写邮箱。</p>

            <a href="${siteUrl}" class="btn btn-primary">返回主页</a>
            <a href="${siteUrl}/blog" class="btn btn-secondary">查看文章</a>

            <p class="email">已为 <strong>${userEmail}</strong> 退订</p>
          </div>
        </body>
      </html>
      `,
      {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }
    )
  } catch (error) {
    console.error('Unsubscribe error:', error)

    return new Response(
      `
      <html>
        <head>
          <title>取消订阅 - 服务器错误</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 100px auto; padding: 20px; text-align: center; }
            .error { color: #dc3545; }
          </style>
        </head>
        <body>
          <h1 class="error">⚠️ 服务器错误</h1>
          <p>处理您的请求时出现错误，请稍后重试。</p>
        </body>
      </html>
      `,
      { status: 500, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    )
  }
}
