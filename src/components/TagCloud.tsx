import Link from 'next/link'
import { getAllTags, getAllPosts } from '@/lib/blog'

interface TagCloudProps {
  className?: string
  maxTags?: number
  showCount?: boolean
}

export default async function TagCloud({
  className = '',
  maxTags = 20,
  showCount = true,
}: TagCloudProps) {
  const [allTags, allPosts] = await Promise.all([getAllTags(), getAllPosts()])

  const tagCounts = allTags.map(tag => ({
    name: tag,
    count: allPosts.filter(post => post.tags && post.tags.includes(tag)).length,
  }))

  const sortedTags = tagCounts
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
    .slice(0, maxTags)

  if (sortedTags.length === 0) {
    return null
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {sortedTags.map(tag => (
        <Link
          key={tag.name}
          href={`/tag/${encodeURIComponent(tag.name)}`}
          className='inline-flex items-center gap-1.5 rounded-lg border border-stone-200/80 bg-stone-100/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-white hover:text-stone-950 dark:border-white/10 dark:bg-white/[0.035] dark:text-stone-300 dark:hover:border-white/25 dark:hover:bg-white/[0.07] dark:hover:text-white'
          title={`${tag.count} 篇文章`}
        >
          <span>{tag.name}</span>
          {showCount && (
            <span className='code-font text-[10px] tabular-nums text-stone-400 dark:text-stone-500'>
              {tag.count}
            </span>
          )}
        </Link>
      ))}
    </div>
  )
}
