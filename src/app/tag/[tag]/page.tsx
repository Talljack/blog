import { ArrowLeft } from 'lucide-react'
import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BlogCard from '@/components/BlogCard'
import { getAllPosts, getAllTags } from '@/lib/blog'

interface TagPageProps {
  params: Promise<{
    tag: string
  }>
}

export async function generateStaticParams() {
  const tags = await getAllTags()
  return tags.map(tag => ({
    tag: tag,
  }))
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag } = await params
  const decodedTag = decodeURIComponent(tag)

  return {
    title: `标签: ${decodedTag}`,
    description: `查看所有标记为 "${decodedTag}" 的文章`,
    alternates: {
      canonical: `https://www.talljack.me/tag/${encodeURIComponent(decodedTag)}`,
    },
    openGraph: {
      title: `标签: ${decodedTag}`,
      description: `查看所有标记为 "${decodedTag}" 的文章`,
      type: 'website',
    },
  }
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params
  const decodedTag = decodeURIComponent(tag)

  const allPosts = await getAllPosts()
  const filteredPosts = allPosts.filter(
    post => post.tags && post.tags.includes(decodedTag)
  )

  if (filteredPosts.length === 0) {
    notFound()
  }

  const relatedTags = Array.from(
    new Set(
      filteredPosts
        .flatMap(post => post.tags || [])
        .filter(t => t !== decodedTag)
    )
  ).slice(0, 10)

  return (
    <div className='mx-auto max-w-5xl px-6 pb-20 pt-8 sm:px-8'>
      <div className='mb-6'>
        <Link
          href='/blog'
          className='group inline-flex items-center text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
        >
          <ArrowLeft className='mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5' />
          返回博客
        </Link>
      </div>

      <header className='border-b border-stone-300/70 pb-8 dark:border-white/10'>
        <p className='code-font text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          TAG ARCHIVE · {filteredPosts.length} ARTICLES
        </p>
        <h1 className='heading-font mt-2.5 text-2xl font-semibold tracking-[-0.018em] text-stone-950 dark:text-stone-100 sm:text-3xl'>
          #{decodedTag}
        </h1>
      </header>

      <div className='mt-6 max-w-3xl'>
        <section>
          <div className='space-y-0'>
            {filteredPosts.map(post => (
              <BlogCard key={post.slug} post={post} showDescription={true} />
            ))}
          </div>
        </section>

        {relatedTags.length > 0 && (
          <aside className='mt-12 border-t border-stone-300/70 pt-8 dark:border-white/10'>
            <h2 className='heading-font mb-4 text-sm font-semibold text-stone-950 dark:text-stone-100'>
              相关标签
            </h2>
            <div className='flex flex-wrap gap-2'>
              {relatedTags.map(relatedTag => (
                <Link
                  key={relatedTag}
                  href={`/tag/${encodeURIComponent(relatedTag)}`}
                  className='inline-flex items-center rounded-lg border border-stone-200/80 bg-stone-100/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-white hover:text-stone-950 dark:border-white/10 dark:bg-white/[0.035] dark:text-stone-300 dark:hover:border-white/25 dark:hover:text-white'
                >
                  {relatedTag}
                </Link>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
