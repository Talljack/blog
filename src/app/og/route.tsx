import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import { siteConfig } from '@/lib/config'

export const runtime = 'nodejs'

const NO_LINE_START_PUNCT = new Set([
  '，',
  '。',
  '！',
  '？',
  '、',
  '；',
  '：',
  '”',
  '’',
  '」',
  '』',
  '）',
  '》',
  '〉',
  '】',
  ',',
  '.',
  '!',
  '?',
  ';',
  ':',
  ')',
  ']',
])

function charUnits(ch: string): number {
  const code = ch.codePointAt(0) ?? 0
  // CJK & fullwidth characters occupy ~2 ASCII visual units
  if (
    (code >= 0x2e80 && code <= 0x9fff) ||
    (code >= 0xac00 && code <= 0xd7af) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe30 && code <= 0xfe4f) ||
    (code >= 0xff00 && code <= 0xffef) ||
    (code >= 0x3000 && code <= 0x303f)
  ) {
    return 2
  }
  if (ch >= 'A' && ch <= 'Z') return 1.2
  return 1
}

function tokenUnits(token: string): number {
  let sum = 0
  for (const ch of token) sum += charUnits(ch)
  return sum
}

/**
 * Tokenize mixed CJK + English text so English words/numbers stay intact
 * while CJK characters wrap cleanly with basic kinsoku (no leading punctuation).
 */
function wrapMixedText(
  text: string,
  maxUnitsPerLine: number,
  maxLines: number
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) return []

  const rawTokens =
    cleaned.match(/[A-Za-z0-9_./+#-]+|\s+|[\uD800-\uDBFF][\uDC00-\uDFFF]|./g) ||
    []

  const lines: string[] = []
  let current = ''
  let currentUnits = 0

  for (let i = 0; i < rawTokens.length; i++) {
    const tok = rawTokens[i]
    if (tok === ' ' && current === '') continue

    const units = tokenUnits(tok)
    const isNoStartPunct = tok.length === 1 && NO_LINE_START_PUNCT.has(tok)

    if (current && currentUnits + units > maxUnitsPerLine && !isNoStartPunct) {
      lines.push(current.trimEnd())
      if (lines.length >= maxLines) {
        const lastIdx = lines.length - 1
        lines[lastIdx] =
          `${lines[lastIdx].replace(/[，。、；：,.!?\s]+$/, '')}…`
        return lines
      }
      current = tok === ' ' ? '' : tok
      currentUnits = tok === ' ' ? 0 : units
    } else {
      current += tok
      currentUnits += units
    }
  }

  if (current.trim()) {
    lines.push(current.trimEnd())
  }

  return lines.slice(0, maxLines)
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const title = (searchParams.get('title') || siteConfig.name).trim()
    const description = (
      searchParams.get('description') || siteConfig.description
    ).trim()
    const type = searchParams.get('type') || 'website'
    const tags = (searchParams.get('tags') || '')
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean)
    const author = searchParams.get('author') || siteConfig.author.name
    const date = searchParams.get('date')

    const isArticle = type === 'article'
    const isTools = type === 'tools'

    const totalTitleUnits = tokenUnits(title)
    const titleFontSize =
      totalTitleUnits <= 34 ? 56 : totalTitleUnits <= 64 ? 46 : 38
    const maxTitleUnitsPerLine =
      titleFontSize === 56 ? 36 : titleFontSize === 46 ? 44 : 52
    const maxTitleLines = titleFontSize === 38 ? 3 : 2
    const titleLines = wrapMixedText(title, maxTitleUnitsPerLine, maxTitleLines)

    const descMaxLines = titleLines.length >= 3 ? 1 : 2
    const descLines = description
      ? wrapMixedText(description, 78, descMaxLines)
      : []

    let formattedDate = ''
    if (date) {
      const parsed = new Date(date)
      if (!Number.isNaN(parsed.getTime())) {
        formattedDate = parsed.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      }
    }

    return new ImageResponse(
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#1c1917',
          padding: '56px 72px',
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top Accent Rule */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            backgroundColor: '#bef264',
            display: 'flex',
          }}
        />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                backgroundColor: '#22201e',
                border: '2px solid rgba(255,255,255,0.16)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width='34'
                height='34'
                viewBox='0 0 32 32'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M8.5 10.5L15.2 16L8.5 21.5'
                  stroke='#FAFAF9'
                  strokeWidth='3'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <rect
                  x='16.5'
                  y='19.5'
                  width='7.5'
                  height='3'
                  rx='1.5'
                  fill='#BEF264'
                />
              </svg>
            </div>

            <div
              style={{
                color: '#f5f5f4',
                fontSize: '28px',
                fontWeight: 700,
                display: 'flex',
              }}
            >
              {siteConfig.name}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#bef264',
              color: '#1c1917',
              padding: '10px 22px',
              borderRadius: '999px',
              fontSize: '16px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1.2px',
              display: 'flex',
            }}
          >
            {isArticle ? 'ARTICLE' : isTools ? 'TOOLS' : 'TALLJACK'}
          </div>
        </div>

        {/* Main Content — Explicit Line Flex Rows Guarantee Zero CJK Overlap */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '22px',
            width: '100%',
            marginTop: '16px',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              width: '100%',
            }}
          >
            {titleLines.map((line, index) => (
              <div
                key={index}
                style={{
                  color: '#fafaf9',
                  fontSize: `${titleFontSize}px`,
                  fontWeight: 800,
                  lineHeight: 1.24,
                  letterSpacing: '-0.02em',
                  display: 'flex',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          {descLines.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                width: '100%',
              }}
            >
              {descLines.map((line, index) => (
                <div
                  key={index}
                  style={{
                    color: '#a8a29e',
                    fontSize: '24px',
                    fontWeight: 400,
                    lineHeight: 1.45,
                    display: 'flex',
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          )}

          {tags.length > 0 && (
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                marginTop: '4px',
              }}
            >
              {tags.slice(0, 4).map((tag, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: 'rgba(190, 242, 100, 0.12)',
                    color: '#d9f99d',
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontSize: '17px',
                    fontWeight: 500,
                    border: '1px solid rgba(190, 242, 100, 0.28)',
                    display: 'flex',
                  }}
                >
                  #{tag}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '22px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                color: '#f5f5f4',
                fontSize: '22px',
                fontWeight: 600,
                display: 'flex',
              }}
            >
              {author}
            </div>
            {formattedDate && (
              <div
                style={{
                  color: '#78716c',
                  fontSize: '20px',
                  display: 'flex',
                }}
              >
                · {formattedDate}
              </div>
            )}
          </div>

          <div
            style={{
              color: '#a8a29e',
              fontSize: '20px',
              fontWeight: 500,
              display: 'flex',
            }}
          >
            {siteConfig.url.replace('https://', '').replace('http://', '')}
          </div>
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (error) {
    console.error('Error generating OG image:', error)

    return new ImageResponse(
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1c1917',
          color: '#fafaf9',
          fontSize: '36px',
          fontWeight: 700,
        }}
      >
        Talljack · www.talljack.me
      </div>,
      {
        width: 1200,
        height: 630,
      }
    )
  }
}
