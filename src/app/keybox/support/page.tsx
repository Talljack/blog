import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'KeyBox Support & Guide · 使用指南与技术支持',
  description:
    'Setup guide, iOS AutoFill & Share Sheet tips, macOS ⌥K & MCP zero-leak workflow, and support contact for KeyBox.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <Link
        href='/keybox'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400'
      >
        ← KeyBox · Local Encrypted Vault
      </Link>
      <h1 className='heading-font mt-3 text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        Support &amp; Quick Start / 使用指南与支持
      </h1>
      <p className='mt-4 leading-7'>
        Zero-cloud-plaintext encrypted vault for iOS &amp; macOS — native
        AutoFill, Passkeys, 2FA TOTP, bank cards, offline OCR, and AI Agent
        zero-leak CLI/MCP.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            iOS 快速上手（免浏览器插件）
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>开启系统自动填充与 Passkeys：</strong>在
              KeyBox「设置」点击 <strong>开启</strong>（或前往 iPhone 设置 →
              通用 → 自动填充与密码 → 开启
              KeyBox），即可原生填充网站密码、Passkey 与 6 位 2FA 动态码。
            </li>
            <li>
              <strong>网页注册 1 步保存：</strong>在 Safari 注册页点键盘上方
              KeyBox → 点右上角 <code>+</code> 自动生成强密码并保存回填；iOS
              26.2+ 更支持系统原生弹窗自动保存。
            </li>
            <li>
              <strong>离线拍照 / 相册识图：</strong>在「录入 →
              智能粘贴」点相机或相册图标，纯离线扫 2FA 二维码或识别银行卡、API
              Key。
            </li>
            <li>
              <strong>小组件、控制中心与 Siri 快捷指令：</strong>
              支持桌面小组件、锁屏小组件、iOS 18 控制中心快捷按钮，以及「分享 →
              Save to KeyBox」和 Siri 原生指令，一键唤起剪贴板预览并加密入库。
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            macOS 主战场使用路径
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>随时呼出面板与设置：</strong>任意窗口按 <code>⌥K</code>
              呼出三栏主界面，按 <code>⌘,</code> 打开设置页（支持切换{' '}
              <code>⌥K</code> / <code>⌥Space</code> / <code>⌃⌥K</code> /{' '}
              <code>⌘⇧K</code>、中英双语、剪贴板自动清空时长）。
            </li>
            <li>
              <strong>平台 API Key 极速录入：</strong>网页点击 Copy 复制完整 Key
              后按 <code>⌥K</code> → <code>⌘N</code> →
              「粘贴并识别网页」，自动读取当前浏览器域名命名（如{' '}
              <code>tavily/default</code> + <code>TAVILY_API_KEY</code>
              ）并关联同域名账号，按 <code>⌘⏎</code> 加密保存后自动清空剪贴板。
            </li>
            <li>
              <strong>注册网站自动抓网址：</strong>停留在 Safari / Chrome / Arc
              注册页按 <code>⌥K</code> → <code>⌘N</code> →
              网站登录，自动抓取当前网址与站点名，点魔棒生成并复制强密码，
              <code>⌘⏎</code> 保存。
            </li>
            <li>
              <strong>Mac ↔ iPhone 端到端加密同步：</strong>通过 iCloud Keychain
              同步密钥 + AES-256-GCM 自动同步（或在终端运行 <code>kb sync</code>
              ），也支持一键{' '}
              <strong>
                AirDrop 隔空投送 <code>.kbvault</code>
              </strong>{' '}
              加密备份到 iPhone。
            </li>
            <li>
              <strong>AI Agent 零明文调用：</strong>Claude Code / Codex / T3
              Code 通过 <code>kb mcp</code> 检索开发类条目、经 Touch ID
              审批在子进程内存中注入密钥并实时脱敏输出；个人银行卡、网站密码与
              Passkey 对 AI 彻底隔离不可见。
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            Contact Support / 联系开发者
          </h2>
          <p className='mt-3'>
            Email:{' '}
            <a
              href='mailto:talljack81@gmail.com?subject=KeyBox%20Support'
              className='text-blue-600 underline dark:text-blue-400'
            >
              talljack81@gmail.com
            </a>
          </p>
        </section>

        <div className='border-t border-stone-200/80 pt-6 text-xs dark:border-white/10'>
          <Link
            href='/keybox/privacy'
            className='text-blue-600 hover:underline dark:text-blue-400'
          >
            Privacy Policy
          </Link>
          <span className='mx-2'>·</span>
          <Link
            href='/keybox/terms'
            className='text-blue-600 hover:underline dark:text-blue-400'
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </article>
  )
}
