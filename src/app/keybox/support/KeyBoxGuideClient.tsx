'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLocale } from '@/components/LocaleProvider'

function CopyCodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className='mt-3 overflow-hidden rounded-xl border border-stone-200/90 bg-stone-950 text-stone-100 dark:border-white/10'>
      <div className='flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-stone-400'>
        <span className='font-mono'>{label || 'Terminal'}</span>
        <button
          type='button'
          onClick={handleCopy}
          className='rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-stone-200 transition-colors hover:bg-white/15'
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className='overflow-x-auto p-3.5 font-mono text-xs leading-6 text-emerald-300'>
        <code>{code}</code>
      </pre>
    </div>
  )
}

const GLOBAL_AGENT_RULE = `## Zero-Plaintext Secrets (KeyBox MCP First)
- Never ask me to paste raw API keys, tokens, or passwords in chat, and never read or create plaintext \`.env*\` secret files.
- Always prefer the \`keybox\` MCP server tools (\`keybox_list_entries\`, \`keybox_http_request\`, \`keybox_run_command\`, \`keybox_get_public_info\`, \`keybox_scan_repo\`) over shelling out to \`kb\` CLI — especially \`keybox_http_request\` for authenticated HTTP calls and \`keybox_run_command\` (auto-loads trusted \`.keybox.toml\` in \`cwd\`). Reserve \`kb\` CLI strictly for human-TTY actions (\`kb init\`, \`kb trust\`, \`kb push\`) or no-MCP environments.`

export default function KeyBoxGuideClient() {
  const { locale: lang, setLocale: setLang } = useLocale()
  const isZh = lang === 'zh'

  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 text-stone-700 dark:text-stone-300 sm:pt-12'>
      <div className='flex items-center justify-between gap-3'>
        <Link
          href='/keybox'
          className='inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400'
        >
          {isZh
            ? '← 返回 KeyBox 产品主页'
            : '← Back to KeyBox Product Overview'}
        </Link>
        <button
          type='button'
          onClick={() => setLang(isZh ? 'en' : 'zh')}
          className='rounded-full border border-stone-300/80 bg-stone-100 px-3.5 py-1 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-200 dark:border-white/15 dark:bg-white/10 dark:text-stone-100 dark:hover:bg-white/15'
        >
          {isZh ? 'English Guide' : '中文使用手册'}
        </button>
      </div>

      <h1 className='heading-font mt-4 text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50'>
        {isZh
          ? 'KeyBox 快速接入与日常开发使用手册'
          : 'KeyBox Developer Quickstart & Daily Workflow Guide'}
      </h1>
      <p className='mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400'>
        {isZh
          ? '3 分钟完成本机初始化，30 秒把任意代码仓库从明文 .env.local 升级为内存注入工作流：网页密码 / 2FA 秒填、AI Agent 零明文联调、Git 提交防泄漏拦截与一键云端部署同步。'
          : 'Set up your Mac once in 3 minutes and onboard any repo in 30 seconds: eliminate plaintext .env.local files on disk, give AI coding agents zero-leak secret access, autofill logins & 2FA everywhere, and push production env vars via Touch ID.'}
      </p>

      {/* Quick Jump Pills */}
      <div className='mt-5 flex flex-wrap gap-2 text-xs'>
        {[
          ['#step-1', isZh ? '1. 本机 2 分钟初始化' : '1. One-Time Mac Setup'],
          ['#step-2', isZh ? '2. 项目 30 秒接入' : '2. 30s Repo Onboarding'],
          ['#step-3', isZh ? '3. 日常 5 大高频场景' : '3. 5 Daily Workflows'],
          ['#step-4', isZh ? '4. iOS 手机端联动' : '4. iOS AutoFill & Sync'],
          ['#faq', isZh ? '5. 常见问题与回滚' : '5. FAQ & Snapshots'],
        ].map(([href, text]) => (
          <a
            key={href}
            href={href}
            className='rounded-full border border-stone-200 bg-stone-50 px-3 py-1 font-medium text-stone-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300 dark:hover:border-blue-400/50 dark:hover:text-blue-300'
          >
            {text}
          </a>
        ))}
      </div>

      <div className='mt-10 space-y-10 text-sm leading-7'>
        {/* Step 1 */}
        <section id='step-1' className='scroll-mt-20'>
          <h2 className='text-xl font-semibold text-stone-950 dark:text-stone-50'>
            {isZh
              ? '第一步：本机一次性初始化（约 2 分钟，装完长期受用）'
              : 'Step 1: One-Time Machine Setup (~2 Minutes)'}
          </h2>
          <p className='mt-2'>
            {isZh
              ? '安装 Apple 公证版 KeyBox.app 与 kb 命令行，并一键接通你电脑上所有的 AI 编程工具（Claude Code、Cursor、Codex、Windsurf、Antigravity、T3 Code）：'
              : 'Install the Apple-notarized KeyBox.app + kb CLI, then connect all installed AI coding agents in one command:'}
          </p>

          <CopyCodeBlock
            label={isZh ? '1. 安装 KeyBox + kb CLI' : '1. Install KeyBox + kb'}
            code={`brew install --cask talljack/tap/keybox
# ${isZh ? '未装 Homebrew 可用校验 SHA-256 的安装脚本：' : 'Or via SHA-256 verified installer script:'}
curl -fsSL https://www.talljack.me/keybox/install.sh | sh`}
          />

          <CopyCodeBlock
            label={
              isZh
                ? '2. 一键接入全部 AI IDE (MCP + Agent Skill)'
                : '2. Connect All AI IDEs (MCP + Agent Skill)'
            }
            code={`kb setup
npx skills add Talljack/keybox-mcp
# ${isZh ? 'T3 Code / Orca 用户可运行下面命令复制 JSON 贴入 MCP 设置：' : 'For T3 Code / Orca, print canonical JSON to paste into MCP settings:'}
kb mcp-config`}
          />

          <div className='mt-4 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] p-4 dark:border-blue-400/20 dark:bg-blue-500/10'>
            <div className='font-semibold text-stone-950 dark:text-stone-100'>
              {isZh
                ? '💡 强烈推荐：把这 4 行「零明文规则」写进全局 Agent 配置'
                : '💡 Recommended: Add 4 Lines to Your Global Agent Rules'}
            </div>
            <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-300'>
              {isZh
                ? '把下面这段话粘进 ~/.claude/CLAUDE.md、~/.codex/AGENTS.md 或 ~/.gemini/GEMINI.md，以后任何新开对话 AI 都会默认主动查 .keybox.toml 与 keybox MCP，不再开口向你要明文或偷读 .env：'
                : 'Append this block to ~/.claude/CLAUDE.md, ~/.codex/AGENTS.md, or ~/.gemini/GEMINI.md so every new AI session defaults to KeyBox automatically:'}
            </p>
            <CopyCodeBlock
              label='~/.claude/CLAUDE.md · ~/.codex/AGENTS.md · ~/.gemini/GEMINI.md'
              code={GLOBAL_AGENT_RULE}
            />
          </div>
        </section>

        {/* Step 2 */}
        <section id='step-2' className='scroll-mt-20'>
          <h2 className='text-xl font-semibold text-stone-950 dark:text-stone-50'>
            {isZh
              ? '第二步：把任意项目 30 秒去 .env 接入'
              : 'Step 2: Onboard Any Repository in 30 Seconds'}
          </h2>
          <p className='mt-2'>
            {isZh
              ? '进入旧项目或刚建的新仓库根目录，顺序跑一次这 4 条命令，即可把明文 .env.local 收进本地加密金库，在仓库里只留下零明文、可安全提交 Git 的 .keybox.toml，并装上 <15ms 的提交前防泄漏钩子（自动兼容标准 .git/hooks 与 Husky）：'
              : 'Inside any project directory, run these 4 commands once to import .env secrets into your encrypted vault, write a zero-plaintext .keybox.toml (safe to commit to Git), and install a <15ms Git pre-commit guard:'}
          </p>

          <CopyCodeBlock
            label={isZh ? '仓库根目录执行一次' : 'Run once per repository'}
            code={`kb scan                                      # ${isZh ? '1. 扫描硬编码 Key 与 .env 暴露（零明文输出）' : '1. Audit hardcoded secrets & .env exposure'}
kb init --from .env.local                    # ${isZh ? '2. 收编 .env.local 并生成 .keybox.toml' : '2. Import .env.local & write .keybox.toml'}
kb init --env prod --from .env.production    # ${isZh ? '   （可选）追加 [env.prod] 生产环境映射' : '   (Optional) add [env.prod] overrides'}
kb trust                                     # ${isZh ? '3. 信任当前仓库 .keybox.toml 的 SHA-256 指纹' : '3. Trust .keybox.toml SHA-256 hash'}
kb guard install                             # ${isZh ? '4. 安装 Git pre-commit 提交前密钥拦截器' : '4. Install <15ms Git pre-commit secret guard'}`}
          />

          <div className='mt-4 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 text-xs leading-6 dark:border-amber-400/20 dark:bg-amber-500/10'>
            <strong className='text-stone-950 dark:text-stone-100'>
              {isZh
                ? '🔒 如何授权某个开发密钥给 AI Agent 使用？'
                : '🔒 Granting AI Agent Access to Specific Dev Keys:'}
            </strong>{' '}
            {isZh
              ? '个人网站密码、Passkey 与银行卡对 MCP 永久物理隐身；开发类 API Key 默认也是「已隔离 Agent」。按 ⌥K 打开 KeyBox → 右键需要给 AI 用的开发条目 → 点击「允许 AI Agent 调用」（还可绑定允许访问的域名白名单如 api.stripe.com，防 Prompt Injection 外发）。'
              : 'Personal logins, Passkeys, and bank cards are permanently invisible to MCP. Developer API keys also default to isolated — press ⌥K, right-click a dev entry, and enable “Allow AI Agent Access” (with optional domain pinning such as api.stripe.com).'}
          </div>
        </section>

        {/* Step 3 */}
        <section id='step-3' className='scroll-mt-20'>
          <h2 className='text-xl font-semibold text-stone-950 dark:text-stone-50'>
            {isZh
              ? '第三步：日常开发 5 大高频场景速查'
              : 'Step 3: 5 Everyday Workflows'}
          </h2>

          <div className='mt-4 space-y-5'>
            <div className='rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]'>
              <h3 className='font-semibold text-stone-950 dark:text-stone-100'>
                {isZh
                  ? '场景 1：本地起服务与跑测试（硬盘彻底删掉 .env.local）'
                  : '1. Run Dev Servers & Tests Without .env.local on Disk'}
              </h3>
              <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '在 package.json 里加一行 "dev:kb": "kb run -- next dev"，密钥仅注入子进程内存。验证跑通后即可删掉硬盘上的明文 .env.local。临时脚本也可用 -w 按需注入：'
                  : 'Add "dev:kb": "kb run -- next dev" to package.json so secrets exist strictly in child-process memory, then delete plaintext .env.local from disk:'}
              </p>
              <CopyCodeBlock
                code={`kb run -- pnpm dev
kb run -w openai/prod -w resend/default -- node scripts/test-mail.mjs`}
              />
            </div>

            <div className='rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]'>
              <h3 className='font-semibold text-stone-950 dark:text-stone-100'>
                {isZh
                  ? '场景 2：自然语言指挥 AI Agent 联调接口与跑测试（MCP 优先，免起 Shell）'
                  : '2. Let AI Agents Debug APIs & Run Suites (MCP-First, Zero Shell)'}
              </h3>
              <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '直接在 Claude Code / Cursor / Codex / T3 Code 对话框说：“用 KeyBox 里的 stripe/test 帮我查一下 /v1/balance 余额” 或 “用 KeyBox 注入密钥跑一遍支付集成测试”。AI 会优先调用 keybox_http_request（免起 Shell + 强制域名白名单）与 keybox_run_command（自动加载目录下已信任的 .keybox.toml），无需绕去跑 kb 命令行。'
                  : 'Ask Claude Code, Cursor, Codex, or T3 Code naturally: “Use KeyBox stripe/test to check /v1/balance” or “Run our billing tests via KeyBox.” Agents invoke keybox_http_request (zero shell + domain pinning) and keybox_run_command (auto-loads trusted .keybox.toml in cwd) directly over MCP.'}
              </p>
            </div>

            <div className='rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]'>
              <h3 className='font-semibold text-stone-950 dark:text-stone-100'>
                {isZh
                  ? '场景 3：网页后台、全屏浏览器、IDE 焦点框 2 秒填入 (⌥K → ↩) + 菜单栏 2FA'
                  : '3. Universal ⌥K → ↩ Instant Fill + Menu Bar 2FA'}
              </h3>
              <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '遇到管理后台 Token 框、云控制台、Electron 编辑器或全屏浏览器：光标点进输入框 → 按 ⌥K → 搜关键词按 ↩ 回车直接注入，0.3 秒自动清空还原剪贴板。需要 6 位动态验证码时，单击屏幕顶部菜单栏 KeyBox 图标即可一键复制实时 2FA 码（或终端 kb totp github --copy）。'
                  : 'Focus any input field (including fullscreen browsers, Electron IDEs, and terminals) → press ⌥K → search and hit ↩ Return (clipboard auto-restores in 0.3s). Click the top macOS menu bar KeyBox icon for 1-click live 6-digit 2FA codes.'}
              </p>
            </div>

            <div className='rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]'>
              <h3 className='font-semibold text-stone-950 dark:text-stone-100'>
                {isZh
                  ? '场景 4：新申请 API Key 极速入库（自动读网页域名 + 擦剪贴板）'
                  : '4. Capture New API Keys in 2 Seconds'}
              </h3>
              <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '在 OpenAI / Upstash / Stripe / Tavily 网页点完 Copy 后，按 ⌥K → ⌘N →「粘贴并识别网页」：自动识别 60+ 密钥前缀与多行 .env 片段，自动读取当前浏览器域名命名，按 ⌘↩ 保存后立即清空剪贴板明文。'
                  : 'Copy any API key or multi-line .env snippet from a web dashboard → press ⌥K → ⌘N → Smart Paste. KeyBox detects 60+ key formats, grabs the browser domain, and clears the clipboard on save (⌘↩).'}
              </p>
            </div>

            <div className='rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]'>
              <h3 className='font-semibold text-stone-950 dark:text-stone-100'>
                {isZh
                  ? '场景 5：项目上线一键推环境变量到 Vercel / Cloudflare / GitHub'
                  : '5. Push Production Secrets to Vercel, Cloudflare & GitHub'}
              </h3>
              <p className='mt-1 text-xs leading-6 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '告别去网页后台逐个复制粘贴：按一下 Touch ID，直接通过内存 stdin 管道喂给官方 CLI（零临时文件、零尾随换行符污染）：'
                  : 'Approve once with Touch ID and stream raw UTF-8 bytes directly over in-memory stdin to your cloud CLI (zero temp files, zero trailing newline bugs):'}
              </p>
              <CopyCodeBlock
                code={`kb push vercel --env prod
kb push wrangler --env prod
kb push gh --env prod --repo owner/repo`}
              />
            </div>
          </div>
        </section>

        {/* Step 4: iOS */}
        <section id='step-4' className='scroll-mt-20'>
          <h2 className='text-xl font-semibold text-stone-950 dark:text-stone-50'>
            {isZh
              ? '第四步：iPhone 手机端无缝接力（免浏览器插件）'
              : 'Step 4: Seamless iPhone AutoFill & E2EE Sync'}
          </h2>
          <ul className='mt-3 list-disc space-y-2 pl-5'>
            <li>
              <strong>
                {isZh
                  ? '开启系统级自动填充与 Passkeys：'
                  : 'Enable System AutoFill & Passkeys: '}
              </strong>
              {isZh
                ? '前往 iPhone「设置 → 通用 → 自动填充与密码 → 开启 KeyBox」，在 Safari 与 Chrome 中均可原生填充密码、Passkey 与 6 位 2FA 动态码。'
                : 'Go to iPhone Settings → General → AutoFill & Passwords → enable KeyBox for native Safari & Chrome logins, Passkeys, and 6-digit 2FA codes.'}
            </li>
            <li>
              <strong>
                {isZh
                  ? '手机注册新账号 1 步保存：'
                  : '1-Tap Mobile Sign-Up Capture: '}
              </strong>
              {isZh
                ? '在手机浏览器注册页点键盘上方 KeyBox → 点右上角 + 自动生成强密码并保存回填，通过你本人的 iCloud 钥匙串端到端加密自动同步回 Mac。'
                : 'Tap KeyBox → + above the iOS keyboard to generate and autofill a strong password on any sign-up page, synced E2EE back to your Mac via iCloud Keychain.'}
            </li>
            <li>
              <strong>
                {isZh
                  ? '离线相机扫 2FA 二维码与分享面板速录：'
                  : 'Offline QR / OCR & Share Sheet: '}
              </strong>
              {isZh
                ? '内置纯离线相机扫描 2FA 二维码、识别银行卡或 API Key，并支持桌面/锁屏小组件、iOS 18 控制中心与系统「分享 → Save to KeyBox」。'
                : 'Scan 2FA QR codes, bank cards, or API keys 100% offline, or capture from any app via the iOS Share Sheet and Control Center widget.'}
            </li>
          </ul>
        </section>

        {/* Step 5: FAQ & Recovery */}
        <section id='faq' className='scroll-mt-20'>
          <h2 className='text-xl font-semibold text-stone-950 dark:text-stone-50'>
            {isZh
              ? '第五步：常见问题与数据后悔药（FAQ）'
              : 'Step 5: Troubleshooting & Safety Nets (FAQ)'}
          </h2>
          <div className='mt-3 space-y-3 text-xs leading-6'>
            <div className='rounded-xl border border-stone-200/80 p-4 dark:border-white/10'>
              <strong className='text-stone-950 dark:text-stone-100'>
                {isZh
                  ? 'Q1：按 ⌥K 选完条目回车后，没有自动填入目标输入框？'
                  : 'Q1: Pressing ↩ in ⌥K does not paste into the focused input?'}
              </strong>
              <p className='mt-1 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? '前往 macOS「系统设置 → 隐私与安全性 → 辅助功能」勾选 KeyBox（若刚刚升级过版本，将开关关掉再重开一次即可刷新系统授权）；也可随时按 ⌘⇧C 安全复制（30 秒后自动清空剪贴板）。'
                  : 'Enable KeyBox under System Settings → Privacy & Security → Accessibility (if you just updated KeyBox, toggle it off and back on once), or press ⌘⇧C for a 30s auto-clearing concealed copy.'}
              </p>
            </div>

            <div className='rounded-xl border border-stone-200/80 p-4 dark:border-white/10'>
              <strong className='text-stone-950 dark:text-stone-100'>
                {isZh
                  ? 'Q2：误删了条目或改错了密钥怎么恢复？'
                  : 'Q2: How do I roll back an accidental deletion or edit?'}
              </strong>
              <p className='mt-1 text-stone-600 dark:text-stone-400'>
                {isZh
                  ? 'KeyBox 在每次删除、覆盖或导入前都会在本地自动保存最近 10 份全加密快照。打开 KeyBox「设置 → 恢复历史…」，或在终端运行 kb snapshots list 与 kb snapshots restore <id> 秒级无损回滚。'
                  : 'KeyBox retains 10 automatic local encrypted checkpoints before deletes or edits. Open KeyBox Settings → Restore… or run `kb snapshots list` and `kb snapshots restore <id>`.'}
              </p>
            </div>

            <div className='rounded-xl border border-stone-200/80 p-4 dark:border-white/10'>
              <strong className='text-stone-950 dark:text-stone-100'>
                {isZh
                  ? 'Q3：如何迁移旧密码或离线解开 .kbvault 备份？'
                  : 'Q3: How do I import/export CSVs or decrypt .kbvault backups without KeyBox?'}
              </strong>
              <p className='mt-1 text-stone-600 dark:text-stone-400'>
                {isZh ? (
                  <>
                    支持 Chrome / Apple 密码 / 1Password / Bitwarden 通用 CSV（
                    <code>kb import-csv</code> / <code>kb export-csv</code>
                    ），并提供开源的 30 行独立 Python 解密脚本{' '}
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/scripts/decrypt_kbvault.py'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 underline dark:text-blue-400'
                    >
                      decrypt_kbvault.py ↗
                    </a>
                    ，即使未安装 KeyBox 也能随时离线恢复。完整 Markdown 手册见{' '}
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/docs/QUICKSTART_zh.md'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 underline dark:text-blue-400'
                    >
                      GitHub 文档 ↗
                    </a>
                    。
                  </>
                ) : (
                  <>
                    Use <code>kb import-csv</code> / <code>kb export-csv</code>{' '}
                    for Chrome, Apple Passwords, 1Password, and Bitwarden, or
                    decrypt any <code>.kbvault</code> backup offline via{' '}
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/scripts/decrypt_kbvault.py'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 underline dark:text-blue-400'
                    >
                      decrypt_kbvault.py ↗
                    </a>
                    . Full Markdown handbook on{' '}
                    <a
                      href='https://github.com/Talljack/keybox-mcp/blob/main/docs/QUICKSTART.md'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 underline dark:text-blue-400'
                    >
                      GitHub ↗
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className='text-lg font-semibold text-stone-950 dark:text-stone-50'>
            {isZh ? '联系与反馈' : 'Contact & Feedback'}
          </h2>
          <p className='mt-2'>
            Email:{' '}
            <a
              href='mailto:talljack81@gmail.com?subject=KeyBox%20Support'
              className='text-blue-600 underline dark:text-blue-400'
            >
              talljack81@gmail.com
            </a>
            <span className='mx-2'>·</span>
            GitHub Issues:{' '}
            <a
              href='https://github.com/Talljack/keybox-mcp/issues'
              target='_blank'
              rel='noopener noreferrer'
              className='text-blue-600 underline dark:text-blue-400'
            >
              Talljack/keybox-mcp ↗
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
