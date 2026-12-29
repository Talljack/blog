import type { AppCatalogItem, AppFeature, AppPurchase } from '@/data/apps'

export type AppEnglishCopy = {
  tagline: string
  description: string
  platforms?: string[]
  statusBadge?: string
  pricing: string
  privacyNote: string
  highlights: AppFeature[]
  screenshotCaptions?: Record<string, string>
  purchase?: Partial<
    Pick<
      AppPurchase,
      | 'priceLabel'
      | 'points'
      | 'note'
      | 'ctaLabel'
      | 'claimLabel'
      | 'externalBuyLabel'
    >
  >
}

export const appsEnCopy: Record<string, AppEnglishCopy> = {
  keybox: {
    tagline:
      'Zero-cloud-plaintext local vault for passwords, 2FA TOTP, and AI Agent secrets.',
    description:
      'A local-first encrypted vault crafted for Apple devices and AI coding workflows: plugin-free system AutoFill & Passkeys, built-in 2FA TOTP authenticator, Apple Wallet cards, clipboard radar with 2-key capture, and a local Broker + MCP server so Claude Code and Cursor can use API keys without ever seeing plaintext.',
    statusBadge: 'macOS & iOS Live',
    pricing:
      'Free up to 15 items · Pro Lifetime $9.99 / Yearly $3.99 (7-day trial)',
    privacyNote:
      'Pure on-device AES-256-GCM encryption + iCloud E2EE sync. Zero custom servers, zero telemetry, and open CSV import/export anytime.',
    highlights: [
      {
        title: 'Zero-Plaintext AI Agent Access & Domain Pinning',
        description:
          'Default-deny allowlist; approved API keys are injected locally by the Broker with automatic output redaction and official domain pinning.',
      },
      {
        title: '2-Key Capture & Clipboard Radar',
        description:
          'One-tap capture banner whenever you copy API keys, .env snippets, or 2FA secrets, with multi-line splitting and multi-account naming.',
      },
      {
        title: 'System AutoFill, Passkeys & 2FA',
        description:
          'Fill passwords and passkeys natively in Safari and Chrome without browser extensions, plus a built-in 6-digit TOTP authenticator.',
      },
      {
        title: 'Zero Lock-In & Cross-Device E2EE',
        description:
          'Sync Mac and iPhone end-to-end encrypted via iCloud, with bidirectional CSV compatibility for 1Password, Chrome, and Apple Passwords.',
      },
    ],
  },
  snappaste: {
    tagline:
      '6.1MB native Swift 6 macOS clipboard: Leica-style AI screenshot stamps, ⌥V OCR image search, plus built-in sp CLI & local MCP.',
    description:
      'Built for Mac users copying code, links, and AI screenshots every day: press ⌥V for a bottom card shelf with Paste Stack and ⇧⏎ plain-text paste; background on-device Vision OCR lets you search error text inside screenshots; captures from T3 Code, Cursor, Claude, and 19 AI CLIs automatically get a clean model & thinking-level stamp (⌘E toggles original); includes sp terminal TUI and zero-dependency local MCP Server. Apple notarized, bilingual, 100% local.',
    platforms: ['macOS 14+', 'Apple Silicon + Intel', 'EN / 中文'],
    statusBadge: 'v1.2 · macOS',
    pricing:
      'Free forever up to 30 items (all features) · Pro $9.99 one-time buyout (2 Macs, no subscription)',
    privacyNote:
      'Apple notarized. History stays strictly local (0700/0600) with zero telemetry or cloud sync; skips 1Password, Bitwarden, and KeyBox automatically.',
    highlights: [
      {
        title: 'Built-in sp CLI & Local MCP Server',
        description:
          'Includes an interactive terminal TUI (sp) and zero-dependency local Stdio MCP (sp mcp). Run sp setup once to connect Claude Code, Cursor, Antigravity, and Codex.',
      },
      {
        title: 'Leica-Style AI Screenshot Stamps',
        description:
          'Auto-appends model and thinking-level footer bars on screenshots from T3 Code, Cursor, Claude, and 19 AI CLIs without cropping—press ⌘E anytime for the untouched original.',
      },
      {
        title: 'Background Vision OCR Search',
        description:
          'Indexes English and Chinese text inside every screenshot on-device so pressing ⌥V finds error messages, codes, or snippets inside images immediately.',
      },
      {
        title: '⌥V Shelf & Paste Stack',
        description:
          'Pick with ← →, paste with ⏎, plain-text paste with ⇧⏎, instant paste with ⌘1–⌘9, or queue sequential copies with Paste Stack.',
      },
    ],
    screenshotCaptions: {
      '/snappaste/hero-promo.png':
        'SnapPaste v1.2 · AI Screenshot Stamps + ⌥V Card Shelf + sp CLI / MCP',
      '/snappaste/ai-stamp-example.png':
        'AI stamps append a clean footer without altering original pixels — ⌘E toggles anytime',
      '/snappaste/main-window.png':
        'Main window · Full-text & Vision OCR screenshot search, filters, and preview',
      '/snappaste/settings-privacy.png':
        'Privacy guards, custom AI tool detection, and bilingual settings',
    },
    purchase: {
      priceLabel: '$9.99 / ¥68 One-Time Buyout',
      points: [
        'Expand history limit to 50 / 100 / 200 items (free tier includes all features for 30 items)',
        'Pay once, no recurring subscription — activate up to 2 Macs with device transfer',
        'Online activation once, works offline forever · 14-day no-questions-asked refund',
      ],
      note: 'The free tier never expires and includes every core feature (AI stamps, OCR search, Paste Stack, sp CLI & local MCP) up to 30 items. Card / Apple Pay checkout issues your license key immediately and emails a copy.',
      claimLabel: 'Claim Afdian Order Key →',
      ctaLabel: 'Email Support',
      externalBuyLabel: 'WeChat / Alipay (Afdian) · ¥68',
    },
  },
  risesip: {
    tagline:
      'Apple Watch anti-sedentary & hydration rhythm companion — wrist haptics still fire even while your iPhone is unlocked.',
    description:
      'A native iOS & watchOS wellness rhythm app built for desk workers and developers. Combine custom "sit 60m → walk 5m" and hourly hydration rules with configurable wrist haptics that never get intercepted by an unlocked iPhone. Reads Apple Health steps and stand minutes to auto-defer reminders, tracks daily heart rate & HRV recovery curves, and includes 5 rhythm presets, Watch complications, and 6 clean shareable posters.',
    statusBadge: 'In App Store Review',
    pricing:
      'Free download · StandSip Pro $2.99 / ¥18 one-time buyout (Family Sharing, no subscription)',
    privacyNote:
      '100% on-device with zero accounts, zero servers, and zero tracking. Reads/writes Apple Health metrics strictly locally with free full JSON backups.',
    highlights: [
      {
        title: 'Wrist-Only Haptics While iPhone Is Unlocked',
        description:
          'Standalone Apple Watch scheduling ensures alerts still vibrate your wrist even while coding or reading on an unlocked iPhone.',
      },
      {
        title: 'Smart Auto-Deferral via Apple Health',
        description:
          'Automatically defers your next sedentary reminder once HealthKit detects 50+ steps or 1+ minute of standing—no nagging right after you sit back down.',
      },
      {
        title: '5 Built-In Rhythms & All-Day HR Curve',
        description:
          'Switch between Desk, Hydration, Recovery, Spine Care, and Deep Focus presets, paired with an interactive heart-rate chart and 4-second undo.',
      },
      {
        title: 'One-Time Buyout & Family Sharing',
        description:
          'Core reminders and JSON backups are free forever; Pro one-time buyout unlocks unlimited Watch rules, 30-day heatmaps, 6 watermark-free posters, and CSV export.',
      },
    ],
    screenshotCaptions: {
      '/risesip/hero-bento.png':
        'StandSip · Wrist-only haptics + 50-step auto-deferral + Live Activity walk timer',
      '/risesip/multi-screen-showcase.png':
        'Warm Paper Light & Deep Slate Dark · All-day HR curve and 6 shareable posters',
    },
  },
  pino: {
    tagline:
      'Minimal native iOS bookkeeping: 2-second Back Tap screenshot logging, on-device receipt OCR & multi-currency budgets.',
    description:
      'Designed for people who hate manual expense entry. Bind Action Button, Back Tap, or Control Center to capture any payment screenshot or paper receipt—on-device Apple Vision OCR extracts merchant and amount in 2 seconds, with cycle budgets, multi-currency conversion, receipt-style posters, and local EV expense sync with RoveDrive.',
    statusBadge: 'In App Store Review',
    pricing:
      'Free core bookkeeping · Pino Pro unlocks AI parsing & unlimited sync',
    privacyNote:
      'Local SwiftData storage + private iCloud sync, with free full JSON backups and universal CSV export.',
    highlights: [
      {
        title: '2-Second Screenshot Logging via Shortcuts',
        description:
          'Signed Apple Shortcut parses Apple Pay, WeChat Pay, or Alipay screenshots right after payment with a single tap.',
      },
      {
        title: 'On-Device OCR & Smart Categorization',
        description:
          'Apple Vision OCR paired with lightweight semantic parsing extracts merchant, currency, category, and tags automatically.',
      },
      {
        title: 'RoveDrive EV Expense Bridge',
        description:
          'Charging, parking, toll, and maintenance bills auto-tag #Vehicle and sync locally into RoveDrive.',
      },
      {
        title: 'Multi-Currency & Cycle Budgets',
        description:
          'Automatic currency conversion, cycle budget alerts, monthly spending recaps, and shareable receipt posters.',
      },
    ],
  },
  rove: {
    tagline:
      'Native dark-cockpit Tesla companion: free iPhone & Apple Watch offline BLE keys, AI Copilot & 176-country footprints.',
    description:
      'Pure Swift 6 Tesla companion app. Standalone offline BLE keys for iPhone & Apple Watch, 19-key vehicle allowlist management, and multi-car switching are free forever—unlock in 300ms even in underground garages with zero signal. Includes a data-grounded AI Copilot (voice, receipt OCR, and 26 confirmed vehicle actions), 176-country lit footprint posters, 9:16 route videos, phantom drain attribution, valet geofencing, off-peak smart charging, and 16-currency tax PDF exports.',
    statusBadge: 'v1.2 · App Store',
    pricing:
      'Offline BLE keys, multi-car & core controls free · Pro $4.99/mo ($39.99/yr), 7-day free trial',
    privacyNote:
      'Uses official Tesla OAuth 2.0 & signed virtual keys—never stores passwords. Bluetooth, Location, and Voice are requested strictly on demand.',
    highlights: [
      {
        title: 'Free iPhone & Apple Watch Offline BLE Key',
        description:
          'Encrypted direct Bluetooth commands unlock doors, frunk, and charge port in under 300ms with zero cellular signal.',
      },
      {
        title: 'Data-Grounded AI Copilot & 26 Safe Actions',
        description:
          'Connects trips, charging, parking, and ledger data with voice input, receipt OCR, and confirmation-gated vehicle controls.',
      },
      {
        title: 'Multi-Car Auto-Switch & 176-Country Videos',
        description:
          'Automatically switches vehicles as you walk up, lights up 176 countries and 34 provinces, and exports 9:16 route videos.',
      },
      {
        title: 'Phantom Drain Breakdown & 16-Currency Tax Ledger',
        description:
          'Attributes sentry, cabin climate, and wake drain down to the cent, with IRS / HMRC mileage tax PDF exports.',
      },
    ],
  },
  daymark: {
    tagline:
      'Automatic life timeline & footprint map: quietly connects daily routes, stays, and Apple Health.',
    description:
      'An automatic life logger with zero manual check-ins. DayMark runs quietly in the background to weave your daily routes, stay locations, Apple Health steps and workouts, and next-morning recaps into a private visual timeline.',
    statusBadge: 'App Store',
    pricing:
      'Free to use · Pro unlocks yearly footprints, unlimited history & insights',
    privacyNote:
      'Location and Health data remain strictly on your device and private iCloud—never uploaded to third-party servers.',
    highlights: [
      {
        title: 'Automatic Daily Timeline',
        description:
          'Organizes daily commutes, trips, stay places, and duration breakdowns without manual check-ins.',
      },
      {
        title: 'Unified Apple Health Integration',
        description:
          'Combines daily steps, active energy, sleep, and workouts right alongside your movement timeline.',
      },
      {
        title: 'City Footprint Map & Recaps',
        description:
          'Replay daily routes and travel footprints by day, month, or year on a crisp interactive map.',
      },
      {
        title: 'Local-First Privacy',
        description:
          'All sensitive location history stays on-device and in your private iCloud with one-tap backup export.',
      },
    ],
  },
  'echo-learn': {
    tagline:
      'Native Apple English trainer: 6 HD AI speaking coaches, 514k offline dictionary, 60 real-world scenarios & 1,851 typing sentences.',
    description:
      'Built natively for iPhone, iPad, Mac, and Apple Watch for learners ready to break through listening and speaking plateaus. Combines sentence-by-sentence blind listening, dictation typing, hands-free AI speaking practice with 6 HD voices, a 514k offline dictionary, Apple Podcasts subscriptions, and spaced repetition—zero ads.',
    statusBadge: 'v1.5 · App Store',
    pricing:
      'Free download (21 scenarios, 14 typing packs, 514k offline dict) · Pro ¥15/mo or ¥68/yr (7-day trial)',
    privacyNote:
      'Study history, vocabulary, and personal materials stay local with private iCloud sync; microphone is only requested during speaking sessions.',
    highlights: [
      {
        title: 'AI Speaking Coach & 6 HD Voices',
        description:
          '6 lifelike US & UK neural speaking partners with hands-free Auto-VAD conversation, target expressions, and word-level feedback.',
      },
      {
        title: '514k Offline Dictionary & Translations',
        description:
          'Instant offline lookups with core-meaning-first definitions, multi-style AI sentence translation, and spaced-repetition flashcards.',
      },
      {
        title: 'Dictation Typing & Apple Podcasts',
        description:
          'Sentence looping, inline fill-in-the-blank listening, 1,851 typing sentences, 39 curated podcasts, and live Apple Podcasts search.',
      },
      {
        title: 'iPhone, iPad, Mac & Apple Watch',
        description:
          'Commute mini-player, Dynamic Island, offline Apple Watch lyrics playback, keyboard shortcuts on Mac/iPad, and private iCloud sync.',
      },
    ],
  },
  youji: {
    tagline:
      'Calm, minimal habit & rhythm tracker that turns long-term consistency into visible momentum.',
    description:
      'A native iOS habit tracker stripped of streak anxiety and clutter. Track reading, workouts, writing, and sleep with clean heatmaps, flexible schedules, and Home Screen widgets.',
    statusBadge: 'App Store',
    pricing: 'Free to use · Pro unlocks unlimited habits & advanced stats',
    privacyNote:
      'Pure on-device and private iCloud storage—no ads, no forced account sign-up.',
    highlights: [
      {
        title: 'Frictionless Daily Check-Ins',
        description:
          'Complete habits right from Home Screen widgets without even opening the app.',
      },
      {
        title: 'Visual Yearly Heatmaps',
        description:
          'See long-term consistency at a glance with clean color blocks and gentle trend charts.',
      },
      {
        title: 'Flexible Cadence & Forgiveness',
        description:
          'Daily, weekly quotas, or custom frequencies so one missed day never breaks your momentum.',
      },
      {
        title: 'Native Craft & Privacy',
        description:
          'Adapts cleanly to Light and Dark modes with private iCloud sync and zero ads.',
      },
    ],
  },
  'menu-hub': {
    tagline:
      'Native macOS menu bar manager: fuzzy-search, group, and trigger menu bar icons from the keyboard.',
    description:
      'Tame a crowded macOS menu bar using public system APIs only—no Screen Recording permission, no account, and no cloud required. Fuzzy-search, group, and trigger any menu bar item with a global shortcut.',
    statusBadge: 'Swift 6 · 10 Languages',
    pricing: 'Open-source & free download',
    privacyNote:
      'Zero Screen Recording permission, zero network requests, 100% local execution.',
    highlights: [
      {
        title: 'Zero Screen Recording Permission',
        description:
          'Built strictly on public macOS APIs, avoiding the privacy concerns of traditional menu bar utilities.',
      },
      {
        title: 'Keyboard Fuzzy Search',
        description:
          'Hit a global hotkey to search and trigger hidden menu bar items instead of hunting around the notch.',
      },
      {
        title: 'Custom Groups & Clean Bar',
        description:
          'Tuck infrequent status icons into tidy groups so your top bar stays calm.',
      },
      {
        title: '10 Languages & Native Speed',
        description:
          'Written in pure Swift 6 with minimal memory footprint and native Light/Dark support.',
      },
    ],
  },
  'skill-market': {
    tagline:
      'Open-source AI Agent Skills marketplace & zero-install Remote HTTP MCP — search, preview, and batch-install 226 curated skills.',
    description:
      'Turns a standard skills/<slug>/SKILL.md Git repository into a database-free bilingual marketplace and stateless Remote Streamable HTTP MCP server. Covers 12 engineering and design categories with 226 curated skills, instant ⌘K search, 4 scenario starter packs, inline references/scripts preview, and one-line MCP integration for Claude Code, Codex, Cursor, OpenCode, and Antigravity.',
    platforms: ['Web', 'Remote MCP', 'MIT Open Source'],
    statusBadge: 'Live · 226 Skills',
    pricing: 'Free online · MIT open-source, 1-click deploy on Vercel',
    privacyNote:
      'Public search and read-only Remote MCP require no login or database; community submissions go through GitHub PR review.',
    highlights: [
      {
        title: 'Zero-Install Remote Streamable HTTP MCP',
        description:
          'Connect /api/mcp in one command so Claude Code, Cursor, and Codex search and load SKILL.md + scripts on demand without bloating local context.',
      },
      {
        title: '226 Curated Skills & 12 Categories',
        description:
          'Instant ⌘K search, Hot Top 10, Editor Picks, and concise bilingual summaries to locate the right workflow fast.',
      },
      {
        title: 'Starter Packs & Multi-Select Batch Install',
        description:
          '4 curated scenario packs plus a floating selection dock that generates one npx skills add command with bundled files.',
      },
      {
        title: 'In-Page File Explorer & Daily AI Radar',
        description:
          'Preview SKILL.md, references/*, and scripts/* inline; daily GitHub Action + DeepSeek discovers trending Skills & MCP servers.',
      },
    ],
    screenshotCaptions: {
      '/skill-market/hero-dark.png':
        'SkillMarket Home · 226 curated skills, Hot Top 10 & instant ⌘K search',
      '/skill-market/skill-detail-dark.png':
        'Skill Detail · One-click install commands, Remote MCP & inline bundled file explorer',
      '/skill-market/hero-light.png':
        'Light & Dark themes with bilingual EN/中文 switching',
    },
  },
  echotype: {
    tagline:
      'Turn any article, video, or audio into an all-in-one AI English listening, speaking, reading & typing studio.',
    description:
      'Open-source multimodal English learning tool with 350+ GitHub Stars. Import any English article, YouTube video, or podcast to generate dictation typing, pronunciation scoring, AI tutor corrections, and CEFR-leveled spaced repetition—available on Web and lightweight Tauri desktop.',
    statusBadge: '350+ GitHub Stars',
    pricing: 'Free on Web · Open-source & self-hostable',
    privacyNote:
      'Supports local browser storage and full self-hosting so you keep control of your study data.',
    highlights: [
      {
        title: 'Turn Any Material Into Practice',
        description:
          'Import articles, video subtitles, or audio and auto-split them into bite-sized listening and typing drills.',
      },
      {
        title: 'Listening, Speaking, Reading & Writing Loop',
        description:
          'Combine blind dictation, pronunciation scoring, and rewriting exercises to turn input into active output.',
      },
      {
        title: 'AI Tutor & CEFR Grading',
        description:
          'Highlights key expressions by CEFR level with instant grammar explanations and natural rewrites.',
      },
      {
        title: 'Web + Lightweight Tauri Desktop',
        description:
          'Start instantly in the browser or download the native macOS / Windows Tauri app for focused offline drills.',
      },
    ],
  },
  indiehackers: {
    tagline:
      'Proof-of-Work Bento CV, verified MRR badges & founder growth teardowns for indie hackers.',
    description:
      'A bilingual Proof-of-Work Bento profile platform for indie makers: claim your short link (indiehackers.cv/you), connect read-only Stripe keys for verified MRR, sync GitHub activity, generate Build-in-Public social posters, and explore real teardowns of profitable solo founders.',
    statusBadge: 'Live · indiehackers.cv',
    pricing: 'Free Bento CV · Pro unlocks custom domains & advanced insights',
    privacyNote:
      'Stripe revenue verification strictly uses read-only Restricted Keys—never touches payouts or funds.',
    highlights: [
      {
        title: 'Short-Link Proof-of-Work Bento Page',
        description:
          'Choose from Minimal Light, Warm Paper, Terminal Dark, and more to showcase all your shipped products in one link.',
      },
      {
        title: 'Verified Stripe MRR & GitHub Activity',
        description:
          'Automatically sync tamper-proof revenue badges and open-source commit activity via read-only keys.',
      },
      {
        title: 'Dynamic OG Posters & Embeddable Badges',
        description:
          'Auto-generate 1200×630 social cards and SVG trust badges you can embed in READMEs and websites.',
      },
      {
        title: 'Bilingual Founder Teardowns & Playbooks',
        description:
          'In-depth breakdowns of cold-start, SEO, and monetization paths from profitable indie hackers.',
      },
    ],
  },
}

export function getLocalizedApp(
  app: AppCatalogItem,
  locale: 'zh' | 'en'
): AppCatalogItem {
  if (locale === 'zh') return app
  const en = appsEnCopy[app.slug]
  if (!en) {
    return { ...app, name: app.enName }
  }
  return {
    ...app,
    name: app.enName,
    tagline: en.tagline,
    description: en.description,
    platforms: en.platforms ?? app.platforms,
    statusBadge: en.statusBadge ?? app.statusBadge,
    pricing: en.pricing,
    privacyNote: en.privacyNote,
    highlights: en.highlights,
    screenshots: app.screenshots?.map(shot => ({
      ...shot,
      caption: en.screenshotCaptions?.[shot.src] ?? shot.caption,
    })),
    purchase: app.purchase
      ? {
          ...app.purchase,
          ...(en.purchase ?? {}),
        }
      : undefined,
  }
}
