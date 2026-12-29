/** @type {import('next').NextConfig} */
const nextConfig = {
  // === 实验性功能 ===
  experimental: {
    mdxRs: true,
  },

  // === 外部包配置 ===
  serverExternalPackages: ['gray-matter', 'remark', 'remark-html'],

  // === 构建优化 ===
  compiler: {
    // 移除 console.log (生产环境)
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? {
            exclude: ['error', 'warn'],
          }
        : false,
  },

  // === 图片优化 ===
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // === 压缩和缓存 ===
  compress: true,

  // === 页面扩展 ===
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],

  // === 输出配置 ===
  // output: 'standalone', // 暂时禁用以修复开发服务器问题

  // === 打包分析 (通过环境变量启用) ===
  ...(process.env.ANALYZE === 'true' && {
    webpack: (config, { isServer }) => {
      if (!isServer) {
        const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
        config.plugins.push(
          new BundleAnalyzerPlugin({
            analyzerMode: 'static',
            openAnalyzer: false,
            reportFilename: '../bundle-analyzer-report.html',
          })
        )
      }
      return config
    },
  }),

  // === 重定向和重写 ===
  async redirects() {
    return [
      {
        source: '/downloads/snappaste/SnapPaste-1.1.0-macOS.dmg',
        destination: '/downloads/snappaste/SnapPaste-1.2.0-macOS.dmg',
        permanent: false,
      },
      {
        source: '/downloads/snappaste/SnapPaste-1.0.0-macOS.dmg',
        destination: '/downloads/snappaste/SnapPaste-1.2.0-macOS.dmg',
        permanent: false,
      },
      {
        source: '/downloads/keybox/KeyBox-0.6.0-macOS.dmg',
        destination: '/downloads/keybox/KeyBox-0.7.0-macOS.dmg',
        permanent: false,
      },
      {
        source: '/downloads/keybox/KeyBox-0.5.2-macOS.dmg',
        destination: '/downloads/keybox/KeyBox-0.7.0-macOS.dmg',
        permanent: false,
      },
      {
        source: '/downloads/keybox/KeyBox-0.5.1-macOS.dmg',
        destination: '/downloads/keybox/KeyBox-0.7.0-macOS.dmg',
        permanent: false,
      },
      {
        source: '/downloads/keybox/KeyBox-0.4.0-macOS.dmg',
        destination: '/downloads/keybox/KeyBox-0.7.0-macOS.dmg',
        permanent: false,
      },
    ]
  },

  async rewrites() {
    return [
      {
        source: '/api/pino-ai/:path*',
        destination: 'https://pino-ai.yugang-cao12.workers.dev/:path*',
      },
    ]
  },

  async headers() {
    const scriptSrcBase = `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://www.google-analytics.com`
    const baseCsp = [
      "default-src 'self'",
      scriptSrcBase,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://pino-ai.yugang-cao12.workers.dev",
      "frame-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; ')

    const bookmarksCsp = [
      "default-src 'self'",
      `${scriptSrcBase} https://platform.twitter.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://pino-ai.yugang-cao12.workers.dev",
      "frame-src 'self' https://platform.twitter.com https://syndication.twitter.com",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; ')

    return [
      {
        source: '/(.*)',
        headers: [
          // 安全性头部
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: baseCsp,
          },
        ],
      },
      {
        // 仅在推文收藏页放行 X/Twitter 官方嵌入脚本与 iframe，其余全站保持最严 CSP
        source: '/bookmarks/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: bookmarksCsp,
          },
        ],
      },
      {
        source: '/api/pino-ai/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
      {
        // 仅对静态媒体文件启用 1 年 immutable 缓存，避免误锁死 /keybox/support 等 HTML 页面
        source:
          '/:dir(images|keybox|pino|daymark|echo-learn|rove|snappaste|risesip|skill-market)/:path*.:ext(png|jpg|jpeg|webp|avif|svg|ico|gif|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/keybox/install.sh',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, must-revalidate',
          },
        ],
      },
      {
        source: '/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Service Worker缓存策略
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        // Manifest文件缓存
        source: '/site.webmanifest',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400',
          },
        ],
      },
    ]
  },

  // === 性能监控 ===
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },

  // === TypeScript 配置 ===
  typescript: {
    // 类型检查在构建时运行
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig
