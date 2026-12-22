import type { Metadata } from 'next'
import ToolsDirectoryClient from './ToolsDirectoryClient'

export const metadata: Metadata = {
  title: '工具 · 应用、Skills 与开源项目',
  description:
    'Talljack 构建的全部应用、Agent Skills、MCP Server 与开源开发工具：KeyBox、拾票 Pino、毛豆漫行 RoveDrive、日迹 DayMark、回声英语 EchoWeave、Menu Hub、EchoType 与开源工作流。',
  alternates: {
    canonical: 'https://www.talljack.me/tools',
  },
}

export default function ToolsPage() {
  return <ToolsDirectoryClient />
}
