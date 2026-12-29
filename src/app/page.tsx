import type { Metadata } from 'next'
import HomeContent from '@/components/HomeContent'
import StructuredData from '@/components/StructuredData'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'zh-CN': siteConfig.url,
    },
  },
}

export default async function HomePage() {
  const allPosts = await getAllPosts()
  const recentPosts = allPosts.slice(0, 5)

  return (
    <>
      <StructuredData type='website' />
      <StructuredData type='person' />
      <HomeContent recentPosts={recentPosts} />
    </>
  )
}
