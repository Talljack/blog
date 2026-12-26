import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'KeyBox Privacy Policy · 隐私政策',
  description:
    'How KeyBox protects your passwords, Passkeys, 2FA codes, bank cards, and API keys with 100% local AES-256-GCM encryption, offline Vision OCR, and zero cloud plaintext.',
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
        Privacy Policy / 隐私政策
      </h1>
      <p className='mt-4 leading-7'>
        KeyBox is an independent iOS and macOS encrypted vault developed by
        Yugang Cao (Talljack) for storing logins, Passkeys, 2FA verification
        codes, bank cards, API keys, database URIs, SSH credentials, and private
        notes.
      </p>
      <p className='mt-2 text-sm text-gray-500'>
        Last updated: December 12, 2026 · 生效日期：2026 年 12 月 12 日
      </p>

      <div className='mt-10 space-y-8 text-sm leading-7'>
        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            1. Zero Cloud Plaintext &amp; Local AES-256-GCM / 纯本地零云端明文
          </h2>
          <p className='mt-3'>
            Every secret stored in KeyBox is encrypted locally on your device
            with AES-256-GCM, and your master key is protected by the Apple
            Keychain. KeyBox requires no account registration, connects to zero
            developer-hosted servers, and contains no third-party analytics,
            crash-tracking, or advertising SDKs.
          </p>
          <p className='mt-2'>
            你的所有密码、Passkeys、银行卡号、CVV、2FA 密钥与 API Key
            均在设备本地使用 AES-256-GCM 加密，主密钥由 Apple Keychain
            保护。无需注册账号，不上传任何明文，无任何第三方统计或广告 SDK。
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            2. System Permissions / 系统权限说明
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>Face ID / Touch ID：</strong>
              仅在设备本地用于解锁保险库、验证 Passkeys
              与授权敏感操作，生物识别数据始终由 Apple Secure Enclave 本地处理。
            </li>
            <li>
              <strong>Camera &amp; Photos（相机与相册）：</strong>
              仅在你主动点击拍照或选图识图时，调用 Apple 原生离线{' '}
              <code>Vision</code> 框架在本地识别 2FA
              二维码、银行卡或密钥文字，图片绝不离开你的设备。
            </li>
            <li>
              <strong>
                AutoFill &amp; Share Extensions（自动填充与系统分享扩展）：
              </strong>
              仅通过本地 App Group 加密容器与主 App 共享数据，用于 Safari 及其他
              App 内的原生自动填充、Passkeys 与快捷入库。
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            3. Optional iCloud E2EE Sync &amp; .kbvault Backups / 加密同步与备份
          </h2>
          <p className='mt-3'>
            When you choose to sync via iCloud Drive, KeyBox writes only an
            already AES-256-GCM encrypted snapshot (<code>sync.kbvault</code>)
            into your personal Apple iCloud container. Portable{' '}
            <code>.kbvault</code> backups are encrypted with your passphrase
            using PBKDF2-HMAC-SHA256 (200,000 iterations) and AES-256-GCM.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            4. StoreKit 2 Purchases / 订阅与终身买断
          </h2>
          <p className='mt-3'>
            KeyBox Pro Lifetime and Yearly subscriptions are processed
            exclusively by Apple App Store (StoreKit 2). KeyBox never accesses
            your billing or payment card information.
          </p>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            5. Contact / 联系方式
          </h2>
          <p className='mt-3'>
            For any privacy questions, email{' '}
            <a
              href='mailto:talljack81@gmail.com?subject=KeyBox%20Privacy'
              className='text-blue-600 underline dark:text-blue-400'
            >
              talljack81@gmail.com
            </a>
            .
          </p>
        </section>

        <div className='border-t border-stone-200/80 pt-6 text-xs dark:border-white/10'>
          <Link
            href='/keybox/support'
            className='text-blue-600 hover:underline dark:text-blue-400'
          >
            Support &amp; User Guide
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
