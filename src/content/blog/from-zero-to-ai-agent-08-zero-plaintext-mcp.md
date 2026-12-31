---
title: '从零到 AI Agent（08）：给 Agent 接工具别再贴明文 Key——我手写零明文 MCP 代理、Touch ID 审批与并发锁的 3 个暗坑'
description: '让 Claude Code、Cursor 或自研 Agent 帮你调 Stripe、部署 Vercel、连数据库时，把 API Key 贴进对话框或明文 .env 是最大的安全隐患。复盘我做本地加密保险箱 KeyBox 的零明文 MCP 代理架构，拆解 Unix Socket 签名验身（LOCAL_PEERPID）、StreamRedactor 三重偏移 Base64 脱敏、POSIX fcntl 丢锁改 BSD flock(2) 与零 .env 推云端闭环。'
date: '2026-12-31'
category: 'AI 实践'
series: '从零到 AI Agent'
seriesOrder: 8
tags:
  ['AI', 'AI Agent', 'MCP', 'KeyBox', 'Security', 'Swift', '从零到 AI Agent']
featured: false
author: 'Talljack'
newsletter: false
---

> **阅读导航**：上一篇（[EP07](/blog/from-zero-to-ai-agent-07-eval-ratchet)）我们用 150 例确定性 Eval 和物理安全联锁守住了 Agent 的行为边界。这一篇解决另一个几乎所有重度 AI 开发者都会撞上的隐患：**当 Agent 需要调十几个外部 API、连数据库、推云端部署时，怎么让它正常干活，但一辈子见不到明文密钥？** 正文用「代驾」类比讲透架构，3 个真实底层暗坑都附了最小代码与诚实威胁边界，最后给出一套从本地到云端的零 `.env` 闭环。

开始用 Claude Code、Codex、Cursor 深度写代码和自动部署后，我发现自己每天都在干一件心里发毛的事：

跑脚本缺 `RESEND_API_KEY`？顺手从密码管理器复制出来贴进 `.env.local`；让 Agent 帮我调一下 Stripe 查账单？直接把 `sk_live_...` 粘进对话框。

直到某天我翻看一个本地会话日志，发现半个月前粘过的几个生产环境 Token 全都原封不动躺在纯文本里——而且只要仓库根目录放着明文 `.env`，Agent 哪怕只是帮你修个构建报错，一个随手的 `cat .env` 就能把整套生产凭据送进大模型上下文窗口。

我想做到一件非常死板的事：**让 AI Agent 照常帮我调接口、跑测试、推 Vercel 环境变量，但它的上下文窗口、对话日志和磁盘目录里，永远不许出现一个字节的明文密钥。**

为此我给自己写了一个本地加密保险箱 [KeyBox](/keybox)，并给它套了一层零明文 **MCP（Model Context Protocol，大模型调用本地工具的通用协议）** 代理。这篇文章不讲空泛概念，直接复盘这套零明文代理落地过程中我亲手踩过的 3 个底层暗坑，以及怎么打通本地到云端的零 `.env` 闭环。

---

## 一、核心思路：用「代驾」替代「把车钥匙交给陌生人」

传统给 Agent 授权的方式，相当于把家门钥匙和车钥匙直接塞给一个陌生人，然后口头嘱咐他「帮我停完车就忘掉钥匙长什么样」——只要他顺手拍张照（进入上下文日志），或者路人塞给他一张假纸条（间接提示词注入），钥匙就彻底失控了。

零明文 MCP 代理换了一种思路，更像**找一个受你指纹看守的本地代驾（Broker）**：

- **AI Agent 只能看到「代号（slug）」**：调用 `keybox_list_entries` 时，返回的只有开发类条目的句柄（比如 `stripe/prod`、`vercel/token`）、标签和脱敏预览。至于你保险库里的**银行卡、网站登录密码、Passkey（通行密钥）**，在协议层就彻底屏蔽，AI 连它们的存在都不知道。
- **真正干活的是本地代理进程**：当 Agent 需要调 Stripe 接口或跑部署脚本时，它只能发请求说「请帮我用 `stripe/prod` 句柄请求 `api.stripe.com`」；本地 `KeyBox.app` 弹出审批窗口展示完整命令与目标域名，等你按下 **Touch ID** 后，才在临时子进程内存里注入密钥执行。
- **返回结果先洗再交**：命令跑完，标准输出和报错信息经过 `StreamRedactor` 实时把密钥擦成 `[REDACTED:stripe/prod]`，再还给 Agent。

![让 AI Agent 干活，但一辈子不让它见到明文 Key：传统 .env 裸奔 vs KeyBox 零明文 MCP 代理架构](/images/from-zero-to-ai-agent-08-zero-plaintext-mcp/01-env-leak-vs-zero-plaintext-mcp.png)
_图 1：把「能调用能力」和「拿到原始明文」拆开——Agent 全程只握有无害句柄，明文只在受指纹保护的本地内存里短暂存活。_

想法听着很顺，但真正写到操作系统底层时，前前后后踩出 3 个非常隐蔽的坑。

---

## 二、暗坑 1：本地 Unix Socket 只校验同用户 UID 根本不够

MCP 服务端（`kb mcp`）和常驻菜单栏的 `KeyBox.app`（负责弹 Touch ID 审批窗口）是两个独立进程，它们之间通过一个本地 **Unix Domain Socket**（`broker.sock`，目录权限 `0700`，不监听任何网络端口）通信。

第一版我只做了常规的 `getpeereid()` 校验：确认连过来的进程属于当前登录用户（同 UID）就放行。

后来做威胁建模时惊出一身冷汗：**你电脑里跑的任意一个未签名 Python 脚本、恶意 npm postinstall 钩子，跟你的终端一样都是同一个 UID！** 如果只验 UID，它们完全可以绕过 `kb`，直接连上 `broker.sock` 疯狂伪造审批弹窗诱导你点同意。

解法是在 `UnixSocketBroker.swift` 里叠加第二道内核级验身——让操作系统内核直接报出对端进程的 PID（`LOCAL_PEERPID`），再用 macOS Security 框架核验它的 **Apple Developer ID 代码签名（TeamIdentifier）**，取不到或验不过一律 Fail-Closed 断连：

```swift
// 1. 先验对端 UID 与当前用户一致
if getpeereid(clientFD, &peerUID, &peerGID) != 0 || peerUID != getuid() {
    close(clientFD); continue
}
// 2. 再让内核报对端 PID（LOCAL_PEERPID），核验是否为同开发者签名的合法 kb 进程
var peerPID: pid_t = 0
var pidLen = socklen_t(MemoryLayout<pid_t>.size)
guard getsockopt(clientFD, SOL_LOCAL, LOCAL_PEERPID, &peerPID, &pidLen) == 0,
      peerPID > 0 else {
    close(clientFD); continue
}
switch Self.verifyProcessTeamIDResult(pid: peerPID, expectedTeamID: teamID) {
case .verified: break
case .staleBinaryAfterUpdate:
    // App 刚热更新时，旧 MCP 进程签名已过期，返回明确重连指引而非静默断开
    Self.sendRejectionAndClose(fd: clientFD, reason: "KeyBox.app was updated...")
    continue
case .unauthorized:
    Self.sendRejectionAndClose(fd: clientFD, reason: "TeamIdentifier did not match.")
    continue
}
```

_(安全注：配合开启 macOS **Hardened Runtime** 可防止未签名脚本向合法进程注入动态库；如果追求更高安全等级、彻底消除极端情况下的 PID 复用竞态，可进一步改用内核 audit token `LOCAL_PEERTOKEN`。)_

这里还顺带踩出了一个真实体验坑：**每当我升级完 `/Applications/KeyBox.app`，已经在后台跑着的旧 `kb mcp` 进程的代码签名校验会立刻失效。** 早期版本直接静默 `close(clientFD)`，Agent 端只看到一个莫名其妙的断连报错；后来我专门拆出了 `.staleBinaryAfterUpdate` 状态，明确告诉调用方「App 已更新，请重启当前 MCP 会话」，问题才算彻底干净。

![防本地脚本冒充：Unix Socket 双重验身 + Touch ID 审批链](/images/from-zero-to-ai-agent-08-zero-plaintext-mcp/02-broker-peerpid-and-touchid.png)
_图 2：从目录权限、同 UID、`LOCAL_PEERPID` 代码签名验身到取消裸回车键的 Touch ID Fail-Closed 审批队列。_

---

## 三、暗坑 2：简单的 `replace()` 根本防不住子进程吐出密钥

审批通过、密钥通过内存环境变量注入给子进程后，下一个问题来了：万一 `curl -v`、报错堆栈或 debug 日志顺手把环境变量打到了 `stdout`/`stderr` 怎么办？

第一版我天真地写了个 `output.replacingOccurrences(of: secret, with: "[REDACTED]")`，跑了两天就被现实打脸三次：

1. **URL 编码漏网**：`curl -v` 或查询参数会把密钥里的 `+`、`/`、`=` 变成 `%2B`、`%2F`、`%3D`，原始字符串根本匹配不上。
2. **HTTP Basic Auth 的 3 种偏移 Base64 陷阱**：当命令用 `curl -u user:$SECRET` 发请求时，生成的 `Authorization: Basic ...` 是把 `user:secret` 拼在一起做 Base64 编码的。因为 `user:` 的字节长度除以 3 可能余 0、1、2，同一个 `secret` 在 Base64 里会出现 **3 种完全不同的字符排列**！必须把密钥分别前置 0、1、2 个填充字节算一遍 Base64，再掐头去尾各切 4 个受边界影响的字符，才能抽出稳定的核心指纹。
3. **跨 Chunk（分片）腰斩**：子进程流式输出时，一个 40 位的 API Key 完全可能前 15 位落在第 1 块缓冲，后 25 位落在第 2 块缓冲，单块各自替换全会漏网。

所以我在 `StreamRedactor.swift` 里专门做了「5 类变体指纹展开（原文 / URL 编码 / 3 偏移 Base64 / JSON 转义 / Hex）+ 尾部滑动缓冲（Carry Buffer）」——每次输出前都扣住尾巴上 `maxNeedleByteLength` 长度的字符，等下一块到了拼在一起扫完再吐出。

![为什么简单的 replace() 根本防不住密钥回显：StreamRedactor 5 类变体指纹与跨 Chunk 缓冲](/images/from-zero-to-ai-agent-08-zero-plaintext-mcp/03-stream-redactor-variants.png)
_图 3：流式脱敏同时覆盖 URL 编码、Basic Auth 3 种偏移 Base64 与跨 Chunk 腰斩，并划清诚实威胁边界。_

这里我必须把**威胁边界**说透，绝不吹牛：`StreamRedactor` 防的是**受信任命令意外把密钥打印进日志**。如果一条恶意 Shell 命令存心把密钥逐字倒序或者加密后 `curl` 到外部服务器，任何输出脱敏都挡不住。

所以真正防恶意命令的底线，从来不是脱敏正则，而是前面那道**完整可滚动命令弹窗 + 取消裸回车键（防手滑误触）+ 400ms 冷静期 + Touch ID 人工审批**；同时免 Shell 的内置 HTTP 代理工具 `keybox_http_request` 还会强制禁止 `301/302/307/308` 自动重定向（防止服务端把你带密钥的请求重定向到攻击者域名）、拦截 `169.254.0.0/16` 等云元数据地址（防 SSRF 服务端请求伪造）。

---

## 四、暗坑 3：多进程并发写密文库，POSIX `fcntl` 差点让我丢数据

KeyBox 跑起来之后，同一台 Mac 上经常会有 3 个以上的进程同时碰 `vault.enc`（AES-256-GCM 加密的密文库）：常驻的 GUI 菜单栏 App、你在终端敲的 `kb` CLI、以及后台挂着的 2 个 Claude/Codex MCP 进程。

早期我按教材习惯打算用 POSIX `fcntl` 文件锁来防并发写覆盖。但在查 macOS 并发文档和跑压测时，踩到了一个 Unix 历史上最臭名昭著的暗坑之一：

**POSIX `fcntl` 锁是「认进程」的（绑定在进程 PID + 文件索引号 inode 上），而不是「认单次打开的文件句柄」的！**

这意味着什么？在同一个进程里（比如常驻的 `KeyBox.app`），A 线程刚拿到写锁正在加密落盘，如果 B 线程恰好打开了一下同一个文件又调用了 `close(fd)`——**操作系统内核会直接把整个进程持有的写锁静默释放掉！** 此时另一个 `kb` 进程趁虚而入写入，两条新存的密钥就这么凭空互相覆盖丢了。

在 `SecretStore.swift` 里，我最终把锁换成了「认单次打开句柄」的 BSD **`flock(2)`**，而且**刻意锁独立的 `.lock` 文件而不是 `vault.enc` 本体**（否则原子 `rename` 替换密文文件时新旧文件底层编号分裂，锁也会失效），再配合文件指纹缓存失效与 SQLite 在线备份 **10 份滚动加密快照**，跑通 10 个进程并发狂写压测，0 丢数据：

```swift
let fd = Darwin.open(lockFileURL.path, O_CREAT | O_RDWR, 0o600)
guard fd >= 0 else {
    throw KeyBoxError.secretStoreError("Unable to open vault lock file")
}
defer { Darwin.close(fd) }

// 用 BSD flock(2) 锁独立 .lock 文件，避开 fcntl 同进程关任一句柄丢锁与 rename 换文件失锁
let op = exclusive ? LOCK_EX : LOCK_SH
while flock(fd, op) != 0 {
    if errno == EINTR { continue }
    throw KeyBoxError.secretStoreError("Unable to acquire cross-process vault lock")
}
defer { _ = flock(fd, LOCK_UN) }
return try body()
```

---

## 五、从本地开发到云端部署的「零 `.env` 闭环」

把单个 MCP 代理做好只是半程。日常开发里最容易破功的环节其实有两个：**老项目里已经躺着一堆 `.env`**，以及**上线前总忍不住复制明文去填 Vercel / GitHub Actions 后台**。

所以我把整条工作流串成了 4 条无明文落盘的命令，彻底把 `.env` 从硬盘上清掉：

![多进程不丢数据（flock）+ 从本地到云端的零 .env 闭环](/images/from-zero-to-ai-agent-08-zero-plaintext-mcp/04-zero-env-lifecycle-and-flock.png)
_图 4：从 POSIX fcntl 改 BSD flock(2) 保住并发安全，再通过 init → trust → guard → push 四步打通全链路零 .env。_

<details>
<summary><strong>🛠️ AI 开发者实操工具箱（点击展开）：4 条命令实现仓库零明文迁移与 MCP 接入</strong></summary>

1. **一键把旧 `.env` 吸进加密库，生成无明文映射表 `.keybox.toml`**：
   ```bash
   kb init          # 解析 .env -> 存入 AES-256-GCM 密文库 -> 生成只含 slug 的 .keybox.toml
   kb trust         # 人工核对 .keybox.toml 后按 Touch ID 锁死路径 + SHA-256（防克隆恶意仓库偷换映射）
   ```
2. **挂进 Git 提交前安检（兼容 Husky v9）**：
   ```bash
   kb guard install # 在 git commit 前高精度扫描拦截误粘贴的 sk_live_ / ghp_ / npm_ 等 Token
   ```
3. **无磁盘直推云端环境变量（Vercel / GitHub / Cloudflare）**：
   ```bash
   kb push vercel   # 通过内存 stdin 管道把密文库里的变量直接推送到 Vercel，全程不生成临时明文文件
   ```
4. **把零明文 MCP 代理接进 Claude Code / Cursor / Codex**：
   ```bash
   claude mcp add keybox -- ~/.local/bin/kb mcp
   ```
   接入后，在项目目录里让 Agent 调用 `keybox_run_command` 时，会自动加载已 `kb trust` 认证过的 `.keybox.toml`；且任何银行卡、网站密码与 Passkey 对 Agent 永远不可见。

</details>

---

## 写在最后

从 [EP01](/blog/from-zero-to-ai-agent-01-minigpt) 手搓 183 万参数 MiniGPT，到 [EP06](/blog/from-zero-to-ai-agent-06-agent-loop) 剥掉框架写出 266 行 ReAct 循环，再到 [EP07](/blog/from-zero-to-ai-agent-07-eval-ratchet) 用 150 例确定性 Eval 锁死行为边界、这一篇用零明文 MCP 代理守住你的生产密钥——你会发现，**真正决定一个 AI Agent 能不能放心交给自己和用户天天用的，往往不是模型又大了多少参数，而是围在模型外面的那一圈「确定性工程护栏」**：

- 权限边界写在操作系统内核和代码签名里（`LOCAL_PEERPID`），不押在口头 Prompt 上；
- 输出脱敏防得住意外，但防恶意操作永远保留人类指纹确认（Fail-Closed Touch ID）；
- 密钥只在进程内存里短暂流过，不进对话框、不进 `.env`、不进 Git 历史。

如果你也在给自己的 Agent 接越来越多的外部工具，不妨今天先做一件最小的事：**检查一下当前项目根目录和 AI 聊天记录里，还有几把正在裸奔的生产钥匙。**
