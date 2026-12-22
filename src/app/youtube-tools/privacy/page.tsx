import Link from 'next/link'

export const metadata = {
  title: '隐私说明 · 团柚泊豆 YouTube 视频制作',
  description: 'YouTube 本地制作工具的数据使用、凭据存储和授权撤销说明。',
  alternates: { canonical: 'https://www.talljack.me/youtube-tools/privacy' },
}

export default function PrivacyPage() {
  return (
    <article className='prose prose-stone mx-auto max-w-3xl px-6 py-14 dark:prose-invert sm:px-8'>
      <Link href='/youtube-tools'>返回应用主页</Link>
      <h1>团柚泊豆 YouTube 视频制作隐私说明</h1>
      <p>更新日期：2026 年 11 月 13 日</p>
      <p>
        本工具由 Talljack 在自己的电脑上运行，用于上传本人视频，并按明确指令更新
        YouTube 视频信息和可见性。
      </p>
      <h2>访问和使用的数据</h2>
      <p>
        工具通过 Google OAuth 授权访问 YouTube，使用频道 ID
        核对目标频道，处理本人选择的视频文件、标题、简介、字幕、标签、可见性及上传记录。
      </p>
      <p>
        使用的 youtube.force-ssl 权限涵盖 YouTube
        内容的读取、编辑和删除能力。当前工作流用于视频上传及信息、可见性更新；频道操作以账号所有者的明确指令为依据。
      </p>
      <h2>存储和传输</h2>
      <p>
        OAuth 客户端凭据和刷新令牌保存在本机 macOS
        钥匙串。临时访问令牌在程序运行时取得，不写入个人档案或输出日志。本地视频、素材、元数据和上传回执保存在本人选择的工程目录。
      </p>
      <p>
        上传时，视频文件及选定元数据通过 Google API 发送到
        YouTube，并按选定可见性保存和展示。初始授权可通过 Google OAuth
        Playground 完成。Google 对数据的处理适用其自身隐私政策。
      </p>
      <p>
        本工具不出售 Google
        用户数据，不将这些数据用于广告，也不提供给数据经纪商。通过 Google API
        取得的信息，其使用和向其他应用的传输遵守{' '}
        <a href='https://developers.google.com/terms/api-services-user-data-policy'>
          Google API Services User Data Policy
        </a>
        ，包括 Limited Use 要求。
      </p>
      <h2>撤销授权和删除数据</h2>
      <p>
        可在{' '}
        <a href='https://myaccount.google.com/connections'>
          Google 账户第三方连接
        </a>
        中撤销授权，并在 macOS 钥匙串访问中删除 personal-ip.youtube
        服务对应的凭据。撤销后需要重新授权才能继续使用。
      </p>
      <p>
        已上传视频可在 YouTube Studio
        中管理或删除。本地源文件和上传记录由账号所有者自行保留或删除。若需协助处理本工具的数据，可联系下方邮箱。
      </p>
      <h2>联系</h2>
      <p>
        <a href='mailto:yugang.cao12@gmail.com'>yugang.cao12@gmail.com</a>
      </p>
    </article>
  )
}
