'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { X, Download, Smartphone } from 'lucide-react'

const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000 // 14 天冷却期
const SHOW_DELAY_MS = 20 * 1000 // 首页停留 20 秒后再轻提示

function isDismissedRecently(): boolean {
  try {
    const raw = localStorage.getItem('pwa-install-dismissed')
    if (!raw) return false
    const ts = parseInt(raw, 10)
    if (Number.isNaN(ts)) return false
    return Date.now() - ts < DISMISS_COOLDOWN_MS
  } catch {
    return false
  }
}

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PWAInstallPrompt() {
  const pathname = usePathname()
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [showInstallBanner, setShowInstallBanner] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)
  const [promptUsed, setPromptUsed] = useState(false) // 跟踪prompt是否已被使用

  // 使用useCallback来稳定事件处理函数
  const handleBeforeInstallPrompt = useCallback(
    (e: BeforeInstallPromptEvent) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setPromptUsed(false)
    },
    []
  )

  const handleAppInstalled = useCallback(() => {
    console.info('应用已安装')
    setIsInstalled(true)
    setShowInstallBanner(false)
    setDeferredPrompt(null)
    localStorage.removeItem('pwa-install-dismissed')
  }, [])

  const handleDisplayModeChange = useCallback((e: MediaQueryListEvent) => {
    console.info('显示模式改变:', e.matches)
    setIsInstalled(e.matches)
  }, [])

  useEffect(() => {
    // 检查是否已经安装
    const checkIfInstalled = () => {
      const isStandalone = window.matchMedia(
        '(display-mode: standalone)'
      ).matches
      const isInWebAppChrome =
        (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true
      const installed = isStandalone || isInWebAppChrome
      console.info('PWA安装状态检查:', {
        isStandalone,
        isInWebAppChrome,
        installed,
      })
      setIsInstalled(installed)
    }

    checkIfInstalled()
  }, [])

  // 仅在首页、已捕获安装事件且未处于 14 天冷却期时，延迟 20 秒展示
  useEffect(() => {
    if (
      pathname !== '/' ||
      isInstalled ||
      !deferredPrompt ||
      isDismissedRecently()
    ) {
      return
    }
    const timer = window.setTimeout(() => {
      setShowInstallBanner(true)
    }, SHOW_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [pathname, isInstalled, deferredPrompt])

  useEffect(() => {
    window.addEventListener(
      'beforeinstallprompt',
      handleBeforeInstallPrompt as EventListener
    )
    window.addEventListener('appinstalled', handleAppInstalled)

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    mediaQuery.addListener(handleDisplayModeChange)

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt as EventListener
      )
      window.removeEventListener('appinstalled', handleAppInstalled)
      mediaQuery.removeListener(handleDisplayModeChange)
    }
  }, [handleBeforeInstallPrompt, handleAppInstalled, handleDisplayModeChange])

  const handleInstallClick = async () => {
    console.info('🔥 handleInstallClick 函数被调用!')
    console.info('🖱️ 用户点击安装按钮')
    console.info('🔍 检查状态:', {
      hasDeferredPrompt: !!deferredPrompt,
      promptUsed,
      isInstalled,
    })

    if (!deferredPrompt) {
      console.warn('❌ 没有可用的安装提示事件')

      // 开发环境提供备用方案
      if (process.env.NODE_ENV === 'development') {
        alert(
          '开发环境：正常的安装提示需要HTTPS环境。\n\n请在生产环境中测试PWA安装功能，或者：\n1. 在Chrome DevTools中启用"Application > Manifest"，点击"安装"\n2. 手动在浏览器地址栏安装PWA'
        )
        setShowInstallBanner(false)
      } else {
        // 生产环境给出更有用的提示
        alert('安装提示不可用。请刷新页面重试。')
      }
      return
    }

    console.info('✅ deferredPrompt 存在，继续执行...')

    if (promptUsed) {
      console.warn('❌ 安装提示已被使用过，需要刷新页面')
      alert('安装提示已失效，请刷新页面后重试。')
      return
    }

    console.info('✅ promptUsed 为 false，继续执行...')

    try {
      console.info('🚀 开始调用 deferredPrompt.prompt()...')
      console.info('📝 deferredPrompt 对象详情:', deferredPrompt)

      setPromptUsed(true) // 标记为已使用
      console.info('✅ 已标记 promptUsed 为 true')

      // 调用安装提示，添加超时处理
      console.info('📞 即将调用 deferredPrompt.prompt()...')

      // 创建超时Promise
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('PWA安装提示超时 (5秒)')), 5000)
      })

      // 使用Promise.race确保不会无限等待
      const promptResult = await Promise.race([
        deferredPrompt.prompt(),
        timeoutPromise,
      ])

      console.info('✅ prompt() 调用成功，返回结果:', promptResult)

      // 等待用户响应，也添加超时
      console.info('⏳ 等待用户选择...')

      const userChoiceTimeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('等待用户选择超时 (10秒)')), 10000)
      })

      const choiceResult = (await Promise.race([
        deferredPrompt.userChoice,
        userChoiceTimeoutPromise,
      ])) as { outcome: 'accepted' | 'dismissed' }

      console.info('📊 用户选择结果:', choiceResult.outcome)

      if (choiceResult.outcome === 'accepted') {
        console.info('✅ 用户接受了安装提示')
        // 安装成功，隐藏横幅
        setShowInstallBanner(false)
        setIsInstalled(true)
      } else {
        console.info('❌ 用户拒绝了安装提示')
        // 用户拒绝，也隐藏横幅并记录
        setShowInstallBanner(false)
        localStorage.setItem('pwa-install-dismissed', Date.now().toString())
      }

      // 清理状态
      console.info('🧹 清理安装提示状态')
      setDeferredPrompt(null)
    } catch (error) {
      console.error('💥 安装提示失败:', error)
      console.error('💥 错误类型:', typeof error)
      console.error('💥 错误详情:', JSON.stringify(error, null, 2))
      console.error(
        '💥 错误堆栈:',
        error instanceof Error ? error.stack : '无堆栈信息'
      )

      setPromptUsed(false) // 失败时重置状态，允许重试

      // 显示错误给用户
      const errorMessage = error instanceof Error ? error.message : '未知错误'

      // 针对不同错误类型给出不同的解决方案
      if (errorMessage.includes('超时')) {
        // 超时错误：提供备用安装方法
        const userAgent = navigator.userAgent.toLowerCase()
        let installInstructions = ''

        if (userAgent.includes('chrome') && !userAgent.includes('edg')) {
          installInstructions = `Chrome浏览器安装方法：
1. 点击地址栏右侧的"安装"图标 ⊕
2. 或者点击浏览器菜单 ⋮ → "安装博客应用"
3. 或者按 Ctrl+Shift+A 打开应用菜单`
        } else if (userAgent.includes('edg')) {
          installInstructions = `Edge浏览器安装方法：
1. 点击地址栏右侧的"安装应用"图标
2. 或者点击浏览器菜单 ⋯ → "应用" → "安装此站点作为应用"`
        } else if (userAgent.includes('firefox')) {
          installInstructions = `Firefox目前不完全支持PWA安装，建议：
1. 使用Chrome或Edge浏览器获得最佳体验
2. 或者将此页面添加到书签以便快速访问`
        } else {
          installInstructions = `通用安装方法：
1. 查看浏览器地址栏是否有"安装"图标
2. 检查浏览器菜单中的"安装应用"选项
3. 建议使用Chrome或Edge浏览器`
        }

        // 给用户选择：重试或查看安装说明
        const retry = confirm(
          `PWA自动安装超时，请尝试手动安装：\n\n${installInstructions}\n\n点击"确定"隐藏此提示，点击"取消"重试自动安装`
        )

        if (retry) {
          // 用户选择查看说明，隐藏安装提示
          console.info('👀 用户选择查看手动安装说明，隐藏自动安装提示')
          setShowInstallBanner(false)
          localStorage.setItem('pwa-install-dismissed', Date.now().toString())
        } else {
          // 用户选择重试，重置状态
          console.info('🔄 用户选择重试自动安装')
          setPromptUsed(false)
        }
      } else if (
        errorMessage.includes('prompt') ||
        errorMessage.includes('user gesture')
      ) {
        alert('安装提示已失效，请刷新页面后重试。')
      } else if (
        errorMessage.includes('not supported') ||
        errorMessage.includes('denied')
      ) {
        alert(
          '浏览器不支持PWA安装或已被禁用。\n\n请尝试:\n1. 使用Chrome、Edge等支持PWA的浏览器\n2. 检查浏览器设置中的安装权限'
        )
      } else {
        alert(
          `安装失败: ${errorMessage}\n\n请尝试刷新页面或手动在浏览器地址栏安装PWA`
        )
      }
    }
  }

  const handleDismiss = () => {
    setShowInstallBanner(false)
    localStorage.setItem('pwa-install-dismissed', Date.now().toString())
  }

  // 如果已安装、不在首页或没有可用安装事件，则不显示
  if (
    isInstalled ||
    pathname !== '/' ||
    !showInstallBanner ||
    !deferredPrompt
  ) {
    return null
  }

  return (
    <div className='fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm'>
      <div className='rounded-xl border border-stone-200/90 bg-white p-4 shadow-xl dark:border-white/15 dark:bg-stone-900'>
        <div className='flex items-start gap-3'>
          <div className='shrink-0'>
            <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-lime-300/80 text-stone-950 dark:bg-lime-300'>
              <Smartphone className='h-5 w-5' />
            </div>
          </div>

          <div className='min-w-0 flex-1'>
            <h3 className='heading-font text-sm font-semibold text-stone-950 dark:text-stone-100'>
              安装到主屏幕
            </h3>
            <p className='mt-1 text-xs text-stone-600 dark:text-stone-400'>
              像原生应用一样快速打开阅读构建笔记
            </p>

            <div className='mt-3 flex gap-2'>
              <button
                onClick={handleInstallClick}
                className='flex items-center gap-1 rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-lime-300 dark:text-stone-950 dark:hover:bg-lime-200'
              >
                <Download className='h-3 w-3' />
                安装
              </button>
              <button
                onClick={handleDismiss}
                className='rounded-lg px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-white/10'
              >
                稍后
              </button>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            aria-label='关闭安装提示'
            className='flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/10 dark:hover:text-stone-200'
          >
            <X className='h-4 w-4' />
          </button>
        </div>
      </div>
    </div>
  )
}
