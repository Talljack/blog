import type { Metadata } from 'next'
import ToolsDirectoryClient from './ToolsDirectoryClient'

export const metadata: Metadata = {
  title: '工具 · 应用、Skills 与开源项目',
  description:
    'Talljack 构建的全部应用、Agent Skills、MCP Server 与开源开发工具：KeyBox、闪贴、小歇、拾票、毛豆漫行、日迹、回声英语、有续、Menu Hub、SkillMarket、EchoType 与开源工作流。',
  alternates: {
    canonical: 'https://www.talljack.me/tools',
  },
}

export default function ToolsPage() {
  return <ToolsDirectoryClient />
}
