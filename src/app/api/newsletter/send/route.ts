import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { getPostBySlug } from '@/lib/blog'
import { hasAdminAccess } from '@/lib/auth'
import { siteConfig } from '@/lib/config'
import { getRedisClient } from '@/lib/redis'

// Resend client for sending emails
const resend = new Resend(process.env.RESEND_API_KEY || '')

// 发送邮件请求验证
const sendNewsletterSchema = z.object({
  slug: z.string().min(1, 'Slug is required'),
  title: z.string().optional(),
  description: z.string().optional(),
  content: z.string().optional(), // 可选的预览内容
  tags: z.array(z.string()).optional(),
  authorKey: z.string().min(1, 'Authorization required'), // 简单的认证
})

export async function POST(request: NextRequest) {
  try {
    const redis = getRedisClient()
    if (!redis) {
      return NextResponse.json(
        { success: false, message: '订阅存储服务暂未配置' },
        { status: 503 }
      )
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { success: false, message: '邮件发送服务 RESEND_API_KEY 暂未配置' },
        { status: 503 }
      )
    }

    const body = await request.json()

    // 验证请求数据
    const result = sendNewsletterSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: '请求参数不正确',
          errors: result.error.issues,
        },
        { status: 400 }
      )
    }

    const { slug, title, description, content, tags, authorKey } = result.data

    // 认证检查：必须配置非空 NEWSLETTER_AUTH_KEY 且匹配，或通过管理员身份认证
    const expectedKey = process.env.NEWSLETTER_AUTH_KEY?.trim()
    const keyMatches = Boolean(expectedKey && authorKey === expectedKey)
    if (!keyMatches && !hasAdminAccess(request)) {
      return NextResponse.json(
        { success: false, message: '未授权访问' },
        { status: 401 }
      )
    }

    // 获取文章信息
    const post = await getPostBySlug(slug)
    if (!post) {
      return NextResponse.json(
        { success: false, message: `文章 "${slug}" 未找到` },
        { status: 404 }
      )
    }

    // 使用文章真实信息（仅当显式传入非空值时才覆盖）
    const finalTitle = title?.trim() || post.title
    const finalDescription = description?.trim() || post.description
    const finalContent =
      content?.trim() || post.content.replace(/<[^>]*>/g, '').slice(0, 260)
    const finalTags = tags && tags.length > 0 ? tags : post.tags

    // 获取所有活跃订阅者
    const allEmails = await redis.smembers('newsletter:emails')
    const activeSubscribers: string[] = []

    for (const email of allEmails) {
      try {
        const subscriberKey = `newsletter:subscriber:${email}`
        const dataStr = await redis.get(subscriberKey)
        if (dataStr) {
          // Handle both string and object responses from Upstash
          let data
          if (typeof dataStr === 'string') {
            data = JSON.parse(dataStr)
          } else {
            data = dataStr // Already an object
          }

          if (data.active !== false) {
            // 默认为激活状态
            activeSubscribers.push(email)
          }
        }
      } catch (e) {
        console.error(`Error processing subscriber ${email}:`, e)
        // Skip invalid data
        continue
      }
    }

    if (activeSubscribers.length === 0) {
      return NextResponse.json({
        success: true,
        message: '没有活跃的订阅者',
        sentCount: 0,
      })
    }

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
    ).replace(/\/$/, '')
    const postUrl = `${siteUrl}/blog/${slug}`
    const tagsHtml =
      finalTags && finalTags.length > 0
        ? `<div style="margin: 18px 0;">
           ${finalTags.map(tag => `<span style="background: #f5f5f4; color: #44403c; border: 1px solid #e7e5e4; padding: 3px 10px; border-radius: 6px; font-size: 12px; margin-right: 6px; display: inline-block;">${tag}</span>`).join('')}
         </div>`
        : ''

    // 批量发送邮件（可以考虑分批发送避免达到API限制）
    const emailPromises = activeSubscribers.map(async email => {
      try {
        // 获取订阅者的取消订阅token
        const subscriberKey = `newsletter:subscriber:${email}`
        const subscriberDataStr = await redis.get(subscriberKey)
        let unsubscribeToken = ''

        if (subscriberDataStr) {
          try {
            let subscriberData
            if (typeof subscriberDataStr === 'string') {
              subscriberData = JSON.parse(subscriberDataStr)
            } else {
              subscriberData = subscriberDataStr // Already an object
            }
            unsubscribeToken = subscriberData.unsubscribeToken || ''
          } catch (e) {
            // Continue without unsubscribe link if data is corrupted
          }
        }

        const { data, error } = await resend.emails.send({
          from: process.env.EMAIL_FROM || 'Talljack <noreply@talljack.me>',
          to: email,
          subject: `新文章：${finalTitle}`,
          html: `
            <div style="max-width: 600px; margin: 0 auto; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #faf9f5; padding: 28px 16px; color: #1c1917;">
              <!-- Header -->
              <div style="background: #1c1917; padding: 28px 28px 24px; border-radius: 14px 14px 0 0;">
                <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #bef264; margin-bottom: 10px;">
                  &gt;_ TALLJACK / WRITING
                </div>
                <h1 style="color: #faf9f5; margin: 0; font-size: 22px; line-height: 1.35; font-weight: 600;">${finalTitle}</h1>
              </div>

              <!-- Content -->
              <div style="background: #ffffff; padding: 28px; border-radius: 0 0 14px 14px; border: 1px solid #e7e5e4; border-top: none;">
                <!-- Description -->
                ${
                  finalDescription
                    ? `
                  <div style="background: #faf9f5; padding: 16px 18px; border-radius: 8px; margin-bottom: 20px; border-left: 3px solid #1c1917;">
                    <p style="color: #44403c; line-height: 1.65; margin: 0; font-size: 15px;">${finalDescription}</p>
                  </div>
                `
                    : ''
                }

                <!-- Tags -->
                ${tagsHtml}

                <!-- Content Preview -->
                ${
                  finalContent
                    ? `
                  <div style="background: #faf9f5; padding: 18px 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e7e5e4;">
                    <p style="color: #78716c; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.12em;">EXCERPT</p>
                    <p style="color: #44403c; line-height: 1.75; margin: 0; font-size: 14px;">${finalContent.substring(0, 220)}${finalContent.length > 220 ? '...' : ''}</p>
                  </div>
                `
                    : ''
                }

                <!-- CTA Button -->
                <div style="text-align: center; margin: 28px 0 24px;">
                  <a href="${postUrl}"
                     style="background: #1c1917; color: #bef264; padding: 13px 28px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 600; font-size: 14px;">
                    阅读全文 →
                  </a>
                </div>

                <!-- Divider -->
                <div style="height: 1px; background: #e7e5e4; margin: 24px 0 20px;"></div>

                <!-- Footer Info -->
                <div style="text-align: center;">
                  <div style="margin-bottom: 14px;">
                    <a href="${siteUrl}/blog" style="color: #1c1917; text-decoration: underline; font-size: 13px; margin: 0 10px;">所有文章</a>
                    <span style="color: #d6d3d1;">·</span>
                    <a href="${siteUrl}" style="color: #1c1917; text-decoration: underline; font-size: 13px; margin: 0 10px;">访问主页</a>
                  </div>
                  ${
                    unsubscribeToken
                      ? `
                    <p style="color: #78716c; font-size: 12px; margin: 0; line-height: 1.6;">
                      不想再收到更新邮件？<a href="${siteUrl}/api/newsletter/unsubscribe?token=${unsubscribeToken}" style="color: #57534e; text-decoration: underline;">一键取消订阅</a>
                    </p>
                  `
                      : ''
                  }
                </div>
              </div>

              <!-- Brand Footer -->
              <div style="text-align: center; margin-top: 16px;">
                <p style="color: #a8a29e; font-size: 11px; margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">
                  talljack.me · 构建笔记
                </p>
              </div>
            </div>
          `,
        })

        if (error) {
          console.error(`Failed to send newsletter to ${email}:`, error)
          return { email, success: false, error }
        }

        return { email, success: true, data }
      } catch (error) {
        console.error(`Newsletter sending error for ${email}:`, error)
        return { email, success: false, error }
      }
    })

    // 等待所有邮件发送完成
    const results = await Promise.allSettled(emailPromises)

    const successCount = results.filter(
      result => result.status === 'fulfilled' && result.value.success
    ).length

    const failedCount = results.length - successCount

    // 记录发送历史（可选）
    const sendRecord = {
      title: finalTitle,
      slug,
      sentAt: new Date().toISOString(),
      recipientCount: activeSubscribers.length,
      successCount,
      failedCount,
    }

    await redis.lpush('newsletter:history', JSON.stringify(sendRecord))

    return NextResponse.json({
      success: true,
      message: `邮件发送完成: ${successCount} 成功, ${failedCount} 失败`,
      sentCount: successCount,
      failedCount,
      totalSubscribers: activeSubscribers.length,
    })
  } catch (error) {
    console.error('Newsletter sending error:', error)

    return NextResponse.json(
      { success: false, message: '服务器错误，请稍后重试' },
      { status: 500 }
    )
  }
}

// 获取发送历史（仅管理员可访问）
export async function GET(request: NextRequest) {
  if (!hasAdminAccess(request)) {
    return NextResponse.json(
      { success: false, message: '未授权访问' },
      { status: 401 }
    )
  }

  try {
    const redis = getRedisClient()
    if (!redis) return NextResponse.json({ history: [] })
    const history = await redis.lrange('newsletter:history', 0, 9) // 获取最近10条记录
    const parsedHistory = history
      .map(record => {
        try {
          return JSON.parse(record)
        } catch (e) {
          return null
        }
      })
      .filter(record => record !== null)

    return NextResponse.json({
      success: true,
      history: parsedHistory,
    })
  } catch (error) {
    console.error('Failed to get newsletter history:', error)
    return NextResponse.json(
      { success: false, message: '获取发送历史失败' },
      { status: 500 }
    )
  }
}
