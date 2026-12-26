import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { siteConfig } from '@/lib/config'
import { hasAdminAccess } from '@/lib/auth'
import { getRedisClient } from '@/lib/redis'
import { rateLimit } from '@/lib/security'

const subscribeRateLimit = rateLimit({
  maxRequests: 5,
  windowMs: 15 * 60 * 1000,
})

// 订阅请求验证
const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
})

// Resend client for sending emails
const resend = new Resend(process.env.RESEND_API_KEY || '')

// 邮件验证正则
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  const limitResult = subscribeRateLimit(request)
  if (!limitResult.allowed) {
    return NextResponse.json(
      { success: false, message: '操作过于频繁，请稍后再试' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()

    // 验证请求数据
    const result = subscribeSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { success: false, message: '请输入有效的邮箱地址' },
        { status: 400 }
      )
    }

    const { email } = result.data
    const normalizedEmail = email.toLowerCase()

    // 额外邮件格式验证
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: '邮箱格式不正确' },
        { status: 400 }
      )
    }

    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json(
        { success: false, message: '订阅存储服务暂未配置' },
        { status: 503 }
      )
    }

    // 检查是否已订阅
    const subscriberKey = `newsletter:subscriber:${normalizedEmail}`
    const existingSubscriber = await redis.get(subscriberKey)
    if (existingSubscriber) {
      return NextResponse.json(
        { success: false, message: '该邮箱已经订阅过了' },
        { status: 409 }
      )
    }

    // 生成取消订阅token
    const unsubscribeToken = crypto.randomUUID()

    // 存储订阅信息到Redis
    const subscriberData = {
      email: normalizedEmail,
      subscribedAt: new Date().toISOString(),
      unsubscribeToken,
      active: true,
    }

    await redis.set(subscriberKey, JSON.stringify(subscriberData))
    await redis.sadd('newsletter:emails', normalizedEmail)
    await redis.incr('newsletter:count')

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
    ).replace(/\/$/, '')

    // 发送欢迎邮件
    if (process.env.RESEND_API_KEY) {
      try {
        const { error } = await resend.emails.send({
          from: process.env.EMAIL_FROM || 'Talljack <noreply@talljack.me>',
          to: email,
          subject: '欢迎订阅 Talljack 的构建日志',
          html: `
            <div style="max-width: 600px; margin: 0 auto; font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif; background: #faf9f5; padding: 24px;">
              <div style="background: #1c1917; padding: 32px 28px; border-radius: 12px 12px 0 0;">
                <p style="color: #bef264; font-family: ui-monospace, Menlo, monospace; font-size: 12px; letter-spacing: 0.14em; margin: 0 0 10px 0;">TALLJACK.ME · NEWSLETTER</p>
                <h1 style="color: #fafaf9; margin: 0; font-size: 24px; font-weight: 600;">欢迎订阅构建日志</h1>
              </div>

              <div style="background: #ffffff; padding: 32px 28px; border-radius: 0 0 12px 12px; border: 1px solid #e7e5e4; border-top: none;">
                <p style="color: #44403c; line-height: 1.75; margin: 0 0 16px 0; font-size: 15px;">感谢你的订阅！这里主要记录独立 App 开发、开源工具，以及《从零到 AI Agent》的真实动手实验。</p>
                <p style="color: #57534e; line-height: 1.75; margin: 0 0 28px 0; font-size: 14px;">不定期更新，只发写透了的长文或重要产品发布，绝不发垃圾邮件。</p>

                <div style="margin: 28px 0;">
                  <a href="${siteUrl}/blog"
                     style="background: #bef264; color: #1c1917; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 600; font-size: 14px;">浏览最新文章 →</a>
                </div>

                <hr style="border: none; height: 1px; background: #e7e5e4; margin: 28px 0;" />

                <p style="color: #78716c; font-size: 12px; margin: 0;">
                  随时可以 <a href="${siteUrl}/api/newsletter/unsubscribe?token=${unsubscribeToken}" style="color: #44403c; text-decoration: underline;">一键退订</a> · <a href="${siteUrl}" style="color: #44403c; text-decoration: underline;">talljack.me</a>
                </p>
              </div>
            </div>
          `,
        })

        if (error) {
          console.error('Failed to send welcome email:', error)
        }
      } catch (emailError) {
        console.error('Welcome email sending error:', emailError)
      }
    }

    return NextResponse.json({
      success: true,
      message: '订阅成功！欢迎邮件已发送到您的邮箱。',
    })
  } catch (error) {
    console.error('Newsletter subscription error:', error)

    return NextResponse.json(
      { success: false, message: '服务器错误，请稍后重试' },
      { status: 500 }
    )
  }
}

// 获取订阅统计（可选的管理端点）
export async function GET() {
  try {
    const redis = getRedisClient()
    if (!redis) return NextResponse.json({ count: 0 })
    const count = (await redis.get('newsletter:count')) || 0
    return NextResponse.json({
      count: Number(count),
      // 不返回具体邮箱地址以保护隐私
    })
  } catch (error) {
    console.error('Failed to get subscriber count:', error)
    return NextResponse.json({ count: 0 })
  }
}

// 管理员取消订阅端点 (普通用户退订请通过 /api/newsletter/unsubscribe?token=...)
export async function DELETE(request: NextRequest) {
  if (!hasAdminAccess(request)) {
    return NextResponse.json(
      { success: false, message: '未授权访问' },
      { status: 401 }
    )
  }

  try {
    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json(
        { success: false, message: '订阅存储服务暂未配置' },
        { status: 503 }
      )
    }
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json(
        { success: false, message: '缺少邮箱参数' },
        { status: 400 }
      )
    }

    const normalizedEmail = email.toLowerCase()
    const subscriberKey = `newsletter:subscriber:${normalizedEmail}`
    const subscriberData = await redis.get(subscriberKey)

    if (subscriberData) {
      await redis.del(subscriberKey)
      await redis.srem('newsletter:emails', normalizedEmail)
      await redis.decr('newsletter:count')

      return NextResponse.json({
        success: true,
        message: '取消订阅成功',
      })
    } else {
      return NextResponse.json(
        { success: false, message: '该邮箱未找到订阅记录' },
        { status: 404 }
      )
    }
  } catch (error) {
    console.error('Unsubscribe error:', error)

    return NextResponse.json(
      { success: false, message: '服务器错误' },
      { status: 500 }
    )
  }
}
