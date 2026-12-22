import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Tag,
  User,
} from 'lucide-react'
import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArticleEnhancer from '@/components/ArticleEnhancer'
import Comments from '@/components/Comments'
import CopyLinkButton from '@/components/CopyLinkButton'
import CopyMarkdownButton from '@/components/CopyMarkdownButton'
import LikeButton from '@/components/LikeButton'
import Newsletter from '@/components/Newsletter'
import StructuredData from '@/components/StructuredData'
import ViewCounter from '@/components/ViewCounter'
import TableOfContents, {
  MobileTableOfContents,
} from '@/components/TableOfContents'
import {
  getPostBySlug,
  getAllPosts,
  getSeriesPosts,
  getRelatedPosts,
} from '@/lib/blog'
import { siteConfig } from '@/lib/config'
import { formatDateChinese } from '@/lib/utils'

interface PostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(post => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: '文章未找到',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const publishedTime = new Date(post.date).toISOString()
  const modifiedTime = post.lastModified
    ? new Date(post.lastModified).toISOString()
    : publishedTime

  const ogParams = new URLSearchParams({
    title: post.title,
    description: post.description || '',
    type: 'article',
    author: post.author || 'Talljack',
    date: post.date,
  })
  if (post.tags && post.tags.length > 0) {
    ogParams.set('tags', post.tags.slice(0, 4).join(','))
  }
  const ogImageUrl = `/og?${ogParams.toString()}`

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags?.join(', '),
    authors: [{ name: post.author || 'Anonymous' }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: [post.author || 'Anonymous'],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
    other: {
      'article:author': post.author || 'Anonymous',
      'article:published_time': publishedTime,
      'article:modified_time': modifiedTime,
      'article:section': post.category || 'Technology',
      ...post.tags?.reduce(
        (acc, tag, index) => ({
          ...acc,
          [`article:tag:${index}`]: tag,
        }),
        {}
      ),
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const [allPosts, seriesPosts, relatedPosts] = await Promise.all([
    getAllPosts(),
    post.series ? getSeriesPosts(post.series) : Promise.resolve([]),
    getRelatedPosts(post.slug, 3),
  ])
  const currentSeriesIndex = seriesPosts.findIndex(p => p.slug === post.slug)
  const prevSeriesPost =
    currentSeriesIndex > 0 ? seriesPosts[currentSeriesIndex - 1] : null
  const nextSeriesPost =
    currentSeriesIndex >= 0 && currentSeriesIndex < seriesPosts.length - 1
      ? seriesPosts[currentSeriesIndex + 1]
      : null

  const currentGlobalIndex = allPosts.findIndex(p => p.slug === post.slug)
  const newerPost =
    currentGlobalIndex > 0 ? allPosts[currentGlobalIndex - 1] : null
  const olderPost =
    currentGlobalIndex >= 0 && currentGlobalIndex < allPosts.length - 1
      ? allPosts[currentGlobalIndex + 1]
      : null

  return (
    <>
      <StructuredData type='article' data={post} />
      <div className='min-h-screen relative'>
        {/* TOC Sidebar - Fixed Desktop Only */}
        {post.tableOfContents && post.tableOfContents.length > 0 && (
          <aside className='hidden xl:block fixed right-4 top-20 w-64 z-30'>
            <div className='sticky top-20'>
              <TableOfContents
                content={post.content}
                position='static'
                className=''
              />
            </div>
          </aside>
        )}

        {/* Main Container */}
        <div className='max-w-3xl mx-auto px-6 pt-8 pb-16 xl:max-w-5xl xl:pr-72'>
          {/* Main Content */}
          <div className='max-w-3xl mx-auto xl:mx-0'>
            {/* 返回链接 - 简洁优雅 */}
            <div className='mb-8'>
              <Link
                href='/blog'
                className='inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors group'
              >
                <ArrowLeft className='w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform' />
                返回博客
              </Link>
            </div>

            {/* 文章头部 */}
            <header className='mb-8'>
              {/* 主题分类与系列专栏 */}
              {(post.category || post.series) && (
                <div className='flex flex-wrap items-center gap-2 mb-3'>
                  {post.category && (
                    <Link
                      href={`/blog?category=${encodeURIComponent(post.category)}`}
                      className='text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors'
                    >
                      {post.category}
                    </Link>
                  )}
                  {post.series && (
                    <Link
                      href={`/blog?series=${encodeURIComponent(post.series)}`}
                      className='inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-lime-100/80 dark:bg-lime-950/50 text-lime-800 dark:text-lime-300 border border-lime-200 dark:border-lime-900 hover:bg-lime-200/70 dark:hover:bg-lime-900/60 transition-colors'
                    >
                      <BookOpen className='w-3.5 h-3.5' />
                      <span>
                        {post.series}
                        {post.seriesOrder !== undefined
                          ? ` · 第 ${post.seriesOrder} 篇`
                          : ''}
                      </span>
                    </Link>
                  )}
                </div>
              )}

              {/* 文章标题 */}
              <h1 className='heading-font text-2xl md:text-3xl font-semibold leading-tight mb-4 text-gray-900 dark:text-gray-100'>
                {post.title}
              </h1>

              {/* 文章描述 */}
              {post.description && (
                <p className='text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-6'>
                  {post.description}
                </p>
              )}

              {/* 文章元信息 - 优雅排版 */}
              <div className='flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-500 mb-6'>
                <div className='flex items-center gap-1'>
                  <Calendar className='w-4 h-4' />
                  <time dateTime={post.date}>
                    {formatDateChinese(post.date)}
                  </time>
                </div>

                {post.readTime && (
                  <div className='flex items-center gap-1'>
                    <Clock className='w-4 h-4' />
                    <span>{post.readTime} 分钟阅读</span>
                  </div>
                )}

                {post.author && (
                  <div className='flex items-center gap-1'>
                    <User className='w-4 h-4' />
                    <span>{post.author}</span>
                  </div>
                )}

                {/* 字数统计 */}
                <div className='flex items-center gap-1'>
                  <span>约 {post.wordCount.toLocaleString()} 字</span>
                </div>

                {/* 浏览量统计（低于阈值时自动隐藏，仅在后台累计） */}
                <ViewCounter
                  slug={post.slug}
                  increment={true}
                  showLeadingDot={true}
                />
              </div>

              {/* 标签 */}
              {post.tags && post.tags.length > 0 && (
                <div className='flex items-center gap-2 flex-wrap'>
                  <Tag className='w-4 h-4 text-gray-400' />
                  {post.tags.map(tag => (
                    <Link
                      key={tag}
                      href={`/tag/${encodeURIComponent(tag)}`}
                      className='tag hover:opacity-80 transition-opacity'
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}
            </header>

            {/* 优雅的分割线 */}
            <div className='elegant-divider mb-8' />

            {/* 文章内容 - 专注阅读模式（含代码高亮复制 + 配图灯箱） */}
            <ArticleEnhancer html={post.content} />

            {/* 系列专栏目录与上下篇导航 */}
            {post.series && seriesPosts.length > 0 && (
              <section className='mt-10 p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40'>
                <div className='flex items-center justify-between gap-2 mb-3'>
                  <Link
                    href={`/blog?series=${encodeURIComponent(post.series)}`}
                    className='inline-flex items-center gap-2 heading-font text-sm font-semibold text-gray-900 dark:text-gray-100 hover:underline'
                  >
                    <BookOpen className='w-4 h-4 text-lime-600 dark:text-lime-400' />
                    <span>系列专栏：{post.series}</span>
                  </Link>
                  <span className='text-xs text-gray-500 dark:text-gray-400'>
                    第 {currentSeriesIndex + 1} / {seriesPosts.length} 篇
                  </span>
                </div>

                <ol className='space-y-1.5 text-sm'>
                  {seriesPosts.map((item, idx) => {
                    const isCurrent = item.slug === post.slug
                    return (
                      <li key={item.slug} className='flex items-baseline gap-2'>
                        <span className='text-xs font-mono text-gray-400 w-5 shrink-0'>
                          {String(item.seriesOrder ?? idx + 1).padStart(2, '0')}
                        </span>
                        {isCurrent ? (
                          <span className='font-medium text-gray-900 dark:text-gray-100'>
                            {item.title}
                            <span className='ml-2 text-[11px] px-1.5 py-0.5 rounded bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300'>
                              当前阅读
                            </span>
                          </span>
                        ) : (
                          <Link
                            href={`/blog/${item.slug}`}
                            className='text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors'
                          >
                            {item.title}
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ol>

                {(prevSeriesPost || nextSeriesPost) && (
                  <div className='mt-4 pt-3 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4 text-xs'>
                    {prevSeriesPost ? (
                      <Link
                        href={`/blog/${prevSeriesPost.slug}`}
                        className='inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 truncate'
                      >
                        <ArrowLeft className='w-3.5 h-3.5 shrink-0' />
                        <span className='truncate'>
                          上一篇：{prevSeriesPost.title}
                        </span>
                      </Link>
                    ) : (
                      <span />
                    )}
                    {nextSeriesPost ? (
                      <Link
                        href={`/blog/${nextSeriesPost.slug}`}
                        className='inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 truncate ml-auto'
                      >
                        <span className='truncate'>
                          下一篇：{nextSeriesPost.title}
                        </span>
                        <ArrowRight className='w-3.5 h-3.5 shrink-0' />
                      </Link>
                    ) : null}
                  </div>
                )}
              </section>
            )}

            {/* 非系列文章的按时间上一篇 / 下一篇导航 */}
            {(!post.series || seriesPosts.length <= 1) &&
              (olderPost || newerPost) && (
                <nav
                  aria-label='文章上下篇导航'
                  className='mt-10 grid gap-3 sm:grid-cols-2'
                >
                  {olderPost ? (
                    <Link
                      href={`/blog/${olderPost.slug}`}
                      className='group flex flex-col rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 transition-colors hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                    >
                      <span className='inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400'>
                        <ArrowLeft className='h-3.5 w-3.5' />
                        上一篇
                      </span>
                      <span className='mt-1.5 line-clamp-1 text-sm font-medium text-stone-900 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                        {olderPost.title}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {newerPost ? (
                    <Link
                      href={`/blog/${newerPost.slug}`}
                      className='group flex flex-col items-end rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-right transition-colors hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                    >
                      <span className='inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400'>
                        下一篇
                        <ArrowRight className='h-3.5 w-3.5' />
                      </span>
                      <span className='mt-1.5 line-clamp-1 text-sm font-medium text-stone-900 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                        {newerPost.title}
                      </span>
                    </Link>
                  ) : null}
                </nav>
              )}

            {/* 文章底部信息 */}
            <footer className='mt-12 pt-8 border-t border-gray-200 dark:border-gray-800'>
              <div className='flex flex-col space-y-4'>
                {/* 文章发布信息 */}
                <div className='text-sm text-gray-500 dark:text-gray-500'>
                  <p>
                    发布于{' '}
                    <time dateTime={post.date}>
                      {formatDateChinese(post.date)}
                    </time>
                    {post.author && <span> · 作者：{post.author}</span>}
                  </p>
                </div>

                {/* 返回链接与互动操作栏（移动端自动折行） */}
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <Link href='/blog' className='elegant-button'>
                    <ArrowLeft className='w-4 h-4 mr-2' />
                    更多博客
                  </Link>

                  <div className='flex flex-wrap items-center gap-2'>
                    <LikeButton slug={post.slug} />
                    {post.rawContent && (
                      <CopyMarkdownButton
                        title={post.title}
                        slug={post.slug}
                        markdown={post.rawContent}
                      />
                    )}
                    <CopyLinkButton />
                    <a
                      href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`${siteConfig.url}/blog/${post.slug}`)}&via=Talljackcv`}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label='分享到 X'
                      title='分享到 X'
                      className='inline-flex items-center justify-center rounded-lg border border-stone-200/80 bg-white/70 p-2 text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300 dark:hover:border-white/25 dark:hover:text-white'
                    >
                      <svg
                        className='h-4 w-4'
                        viewBox='0 0 24 24'
                        fill='currentColor'
                        aria-hidden='true'
                      >
                        <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </footer>

            {/* 文章底部订阅卡 */}
            <div className='mt-10'>
              <Newsletter
                variant='card'
                title='喜欢这篇？订阅后续更新'
                description='新文章发布时发一封干净的邮件，不发垃圾内容，随时可退订。'
              />
            </div>

            {/* 相关文章推荐 */}
            {relatedPosts.length > 0 && (
              <section className='mt-10 pt-8 border-t border-stone-200/80 dark:border-white/10'>
                <h2 className='heading-font text-sm font-semibold text-stone-900 dark:text-stone-100 mb-4'>
                  继续阅读
                </h2>
                <div className='grid gap-3 sm:grid-cols-3'>
                  {relatedPosts.map(rel => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className='group flex flex-col justify-between rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 transition-colors hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                    >
                      <div>
                        {rel.category && (
                          <span className='code-font text-[10px] text-lime-700 dark:text-lime-400'>
                            {rel.category}
                          </span>
                        )}
                        <h3 className='mt-1 line-clamp-2 text-sm font-medium text-stone-900 transition-colors group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-lime-300'>
                          {rel.title}
                        </h3>
                      </div>
                      <p className='mt-3 text-[11px] text-stone-500 dark:text-stone-400'>
                        {formatDateChinese(rel.date)} · {rel.readTime} 分钟
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* 评论系统 */}
            <div className='mt-12'>
              <div className='elegant-divider mb-8' />
              <Comments slug={post.slug} title={post.title} />
            </div>
          </div>
        </div>

        {/* Mobile TOC */}
        {post.tableOfContents && post.tableOfContents.length > 0 && (
          <MobileTableOfContents content={post.content} />
        )}
      </div>
    </>
  )
}
