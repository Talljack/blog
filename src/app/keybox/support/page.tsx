import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'KeyBox Support & Guide · 使用指南与技术支持',
  description:
    'Setup guide, iOS AutoFill & Share Sheet tips, macOS ⌥K & MCP zero-leak workflow, and support contact for KeyBox.',
}

export default function Page() {
  return (
    <article className='mx-auto max-w-3xl px-6 pb-16 text-gray-700 dark:text-gray-300'>
      <p className='text-sm font-medium text-blue-600 dark:text-blue-400'>
        KeyBox · Local Encrypted Vault
      </p>
      <h1 className='mt-3 text-3xl font-semibold text-gray-950 dark:text-gray-50'>
        Support &amp; Quick Start / 使用指南与支持
      </h1>
      <p className='mt-4 leading-7'>
        Zero-cloud-plaintext encrypted vault for iOS &amp; macOS — native
        AutoFill, Passkeys, 2FA TOTP, bank cards, offline OCR, and AI Agent
        zero-leak CLI/MCP.
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            iOS 快速上手（免浏览器插件）
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>开启系统自动填充与 Passkeys：</strong>在
              KeyBox「设置」点击 <strong>开启</strong>（或前往 iPhone 设置 →
              通用 → 自动填充与密码 → 开启 KeyBox）。
            </li>
            <li>
              <strong>网页注册 1 步保存：</strong>在 Safari 注册页点键盘上方
              KeyBox → 点右上角 <code>+</code> 自动生成强密码并保存回填；iOS
              26.2+ 更支持系统原生弹窗自动保存。
            </li>
            <li>
              <strong>离线拍照/相册识图：</strong>在「录入 →
              智能粘贴」点相机或相册图标，纯离线扫 2FA 二维码或识别银行卡、API
              Key。
            </li>
            <li>
              <strong>快捷指令与分享菜单：</strong>选中任意密钥点「分享 → Save
              to KeyBox」，或将 <code>keybox://capture/clipboard</code>{' '}
              绑定到操作按钮 / 控制中心。
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
            macOS 主战场使用路径
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>随时呼出面板：</strong>任意窗口按 <code>⌥K</code>
              （菜单栏可切换 <code>⌥Space</code> / <code>⌘⇧K</code>）。
            </li>
            <li>
              <strong>注册网站自动抓网址：</strong>停留在 Safari / Chrome
              注册页按 <code>⌥K</code> → Capture →
              Login，自动填好当前网址与站点名，点魔棒生成并复制强密码，
              <code>⌘⏎</code> 保存。
            </li>
            <li>
              <strong>Mac ↔ iPhone 同步：</strong>点顶部 ☁️ 云同步图标开启
              iCloud Drive 自动加密同步（或在终端运行 <code>kb sync</code>
              ），也支持一键{' '}
              <strong>
                AirDrop 隔空投送 <code>.kbvault</code>
              </strong>{' '}
              到 iPhone。
            </li>
            <li>
              <strong>AI Agent 零明文调用：</strong>Claude Code / Codex / T3
              Code 通过 <code>kb mcp</code> 检索备注与标签、经 Touch ID
              审批在子进程内存中注入密钥并实时脱敏输出。
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-gray-950 dark:text-gray-50'>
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

        <div className='border-t border-gray-200 pt-6 text-xs dark:border-gray-800'>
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
