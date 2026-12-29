import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import Header from '@/components/Header'
import OfflineIndicator from '@/components/OfflineIndicator'
import PWAInstallPrompt from '@/components/PWAInstallPrompt'
import PWAUpdateBanner from '@/components/PWAUpdateBanner'
import ScrollToTop from '@/components/ScrollToTop'
import SEOOptimizer from '@/components/SEOOptimizer'
import { LocaleProvider } from '@/components/LocaleProvider'
import { ThemeProvider } from '@/components/ThemeProvider'
import { siteConfig } from '@/lib/config'
import { getDefaultMetadata } from '@/lib/metadata'
import { viewport as defaultViewport } from '@/lib/viewport'
import type { Metadata, Viewport } from 'next'
import './globals.css'

// 使用增强的元数据生成系统
const {
  alternates: _defaultAlternates,
  robots: _defaultRobots,
  ...baseDefaultMetadata
} = getDefaultMetadata()

export const metadata: Metadata = {
  ...baseDefaultMetadata,
  metadataBase: new URL(siteConfig.url),

  // 模板设置 - 允许子页面自定义标题
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },

  // 仅保留全局 RSS 声明，canonical 由各页面自行声明，避免子页误指首页
  alternates: {
    ...(siteConfig.features.enableRss && {
      types: {
        'application/rss+xml': `${siteConfig.url}/feed.xml`,
      },
    }),
  },

  // 验证标签
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: {
      'baidu-site-verification': [process.env.BAIDU_SITE_VERIFICATION || ''],
      'msvalidate.01': [process.env.BING_SITE_VERIFICATION || ''],
    },
  },

  // 分类
  category: 'Technology',

  // 应用程序信息
  applicationName: siteConfig.name,

  // 引用策略
  referrer: 'origin-when-cross-origin',

  // 格式检测
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false,
  },

  // PWA Manifest & Apple Web App
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: siteConfig.name,
  },

  // 其他有用的元数据
  other: {
    'mobile-web-app-capable': 'yes',
    'format-detection': 'telephone=no',
    'msapplication-TileColor': '#1c1917',
    'msapplication-config': '/browserconfig.xml',
  },
}

// 导出viewport配置 (Next.js 15+)
export const viewport: Viewport = defaultViewport

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='zh-CN' suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a
          href='#main-content'
          className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-lime-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-stone-950 focus:shadow-lg focus:outline-none'
        >
          跳转到主内容
        </a>
        <GoogleAnalytics />
        <SEOOptimizer />
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider>
            <PWAUpdateBanner />
            <div className='relative min-h-screen flex flex-col'>
              <Header />
              <main
                id='main-content'
                className='flex-1'
                role='main'
                aria-label='主要内容'
              >
                {children}
              </main>
              <Footer />
              <ScrollToTop threshold={200} />
              <OfflineIndicator />
              <PWAInstallPrompt />
            </div>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
