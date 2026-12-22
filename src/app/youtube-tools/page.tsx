import Link from 'next/link'

export const metadata = {
  title: '团柚泊豆 YouTube 视频制作',
  description: 'Talljack 用于上传和管理自己 YouTube 视频的本地制作工具。',
  alternates: { canonical: 'https://www.talljack.me/youtube-tools' },
}

export default function YouTubeToolsPage() {
  return (
    <article className='prose prose-stone mx-auto max-w-3xl px-6 py-14 dark:prose-invert sm:px-8'>
      <p className='code-font text-sm tracking-widest'>
        TALLJACK / YOUTUBE TOOLS
      </p>
      <h1>团柚泊豆 YouTube 视频制作</h1>
      <p>
        这是 Talljack 为自己的 YouTube
        频道使用的本地视频制作与发布工具，帮助上传英语学习视频，并按本人指令更新视频信息和可见性。
      </p>
      <h2>工具如何使用</h2>
      <p>
        视频在本地制作、预览和确认后，通过 YouTube Data API
        上传。发布前核对目标频道，保留本地上传回执，方便后续管理。
      </p>
      <h2>Google 账户授权</h2>
      <p>
        工具通过 Google OAuth 获得本人授权，访问自己的 YouTube
        频道。授权凭据保存在本机 macOS 钥匙串，工具在需要时自动刷新访问凭据。
      </p>
      <p>
        本工具供账号所有者个人使用。目前不提供面向公众的注册或在线上传服务。
      </p>
      <p>
        <Link href='/youtube-tools/privacy'>阅读隐私说明</Link>
        ，了解数据的使用、存储和撤销授权方式。
      </p>
      <h2>联系开发者</h2>
      <p>
        <a href='mailto:yugang.cao12@gmail.com'>yugang.cao12@gmail.com</a>
      </p>
    </article>
  )
}
