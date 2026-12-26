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
import 'katex/dist/katex.min.css'
import ArticleEnhancer from '@/components/ArticleEnhancer'
import Comments from '@/components/Comments'
import CopyLinkButton from '@/components/CopyLinkButton'
import CopyMarkdownButton from '@/components/CopyMarkdownButton'
import LikeButton from '@/components/LikeButton'
import Newsletter from '@/components/Newsletter'
import ReadingProgress from '@/components/ReadingProgress'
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

  const hasToc =
    Boolean(post.tableOfContents) && (post.tableOfContents?.length ?? 0) > 0

  return (
    <>
      <ReadingProgress color='#84cc16' height={3} />
      <StructuredData type='article' data={post} />
      <div className='relative min-h-screen'>
        <div className='mx-auto max-w-5xl px-6 pb-20 pt-8 sm:px-8'>
          <div
            className={
              hasToc
                ? 'xl:grid xl:grid-cols-[minmax(0,1fr)_15.5rem] xl:items-start xl:gap-12'
                : 'max-w-3xl'
            }
          >
            {/* Main Content Column */}
            <div className='min-w-0 max-w-3xl'>
              {/* 返回链接 */}
              <div className='mb-8'>
                <Link
                  href='/blog'
                  className='group inline-flex items-center text-sm text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                >
                  <ArrowLeft className='mr-2 h-4 w-4 transition-transform group-hover:-translate-x-0.5' />
                  返回博客
                </Link>
              </div>

              {/* 文章头部 */}
              <header className='mb-8'>
                {/* 主题分类与系列专栏 */}
                {(post.category || post.series) && (
                  <div className='mb-3.5 flex flex-wrap items-center gap-2'>
                    {post.category && (
                      <Link
                        href={`/blog?category=${encodeURIComponent(post.category)}`}
                        className='rounded-full border border-stone-200/80 bg-stone-100/80 px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-200/70 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:border-white/20 dark:hover:bg-white/[0.12]'
                      >
                        {post.category}
                      </Link>
                    )}
                    {post.series && (
                      <Link
                        href={`/blog?series=${encodeURIComponent(post.series)}`}
                        className='inline-flex items-center gap-1.5 rounded-full border border-lime-300/70 bg-lime-100/75 px-2.5 py-1 text-xs font-medium text-lime-900 transition-colors hover:bg-lime-200/75 dark:border-lime-500/30 dark:bg-lime-950/50 dark:text-lime-300 dark:hover:bg-lime-900/60'
                      >
                        <BookOpen className='h-3.5 w-3.5' />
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
                <h1 className='heading-font mb-4 text-balance text-2xl font-semibold leading-tight tracking-[-0.018em] text-stone-950 dark:text-stone-100 md:text-[2.1rem] md:leading-[1.24]'>
                  {post.title}
                </h1>

                {/* 文章描述 */}
                {post.description && (
                  <p className='mb-6 text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                    {post.description}
                  </p>
                )}

                {/* 文章元信息 */}
                <div className='mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-500 dark:text-stone-400'>
                  <div className='flex items-center gap-1.5'>
                    <Calendar className='h-4 w-4 text-stone-400 dark:text-stone-500' />
                    <time dateTime={post.date} className='tabular-nums'>
                      {formatDateChinese(post.date)}
                    </time>
                  </div>

                  {post.readTime && (
                    <div className='flex items-center gap-1.5'>
                      <Clock className='h-4 w-4 text-stone-400 dark:text-stone-500' />
                      <span className='tabular-nums'>
                        {post.readTime} 分钟阅读
                      </span>
                    </div>
                  )}

                  {post.author && (
                    <div className='flex items-center gap-1.5'>
                      <User className='h-4 w-4 text-stone-400 dark:text-stone-500' />
                      <span>{post.author}</span>
                    </div>
                  )}

                  <div className='flex items-center gap-1'>
                    <span className='tabular-nums'>
                      约 {post.wordCount.toLocaleString()} 字
                    </span>
                  </div>

                  <ViewCounter
                    slug={post.slug}
                    increment={true}
                    showLeadingDot={true}
                  />
                </div>

                {/* 标签 */}
                {post.tags && post.tags.length > 0 && (
                  <div className='flex flex-wrap items-center gap-1.5'>
                    <Tag className='mr-0.5 h-3.5 w-3.5 text-stone-400 dark:text-stone-500' />
                    {post.tags.map(tag => (
                      <Link
                        key={tag}
                        href={`/tag/${encodeURIComponent(tag)}`}
                        className='inline-flex items-center rounded-md bg-stone-100/90 px-2.5 py-1 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-200/80 hover:text-stone-950 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.12] dark:hover:text-white'
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}
              </header>

              {/* 分割线 */}
              <div className='mb-8 border-t border-stone-200/80 dark:border-white/10' />

              {/* 文章内容（代码高亮复制 + 配图灯箱 + 折叠块 + 数学公式） */}
              <ArticleEnhancer html={post.content} />

              {/* 系列专栏目录与上下篇导航 */}
              {post.series && seriesPosts.length > 0 && (
                <section className='mt-12 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.025]'>
                  <div className='mb-3.5 flex items-center justify-between gap-2'>
                    <Link
                      href={`/blog?series=${encodeURIComponent(post.series)}`}
                      className='heading-font inline-flex items-center gap-2 text-sm font-semibold text-stone-950 hover:underline dark:text-stone-100'
                    >
                      <BookOpen className='h-4 w-4 text-lime-600 dark:text-lime-400' />
                      <span>系列专栏：{post.series}</span>
                    </Link>
                    <span className='code-font text-xs tabular-nums text-stone-500 dark:text-stone-400'>
                      第 {currentSeriesIndex + 1} / {seriesPosts.length} 篇
                    </span>
                  </div>

                  <ol className='space-y-2 text-sm'>
                    {seriesPosts.map((item, idx) => {
                      const isCurrent = item.slug === post.slug
                      return (
                        <li
                          key={item.slug}
                          className='flex items-baseline gap-2.5'
                        >
                          <span className='code-font w-5 shrink-0 text-xs tabular-nums text-stone-400 dark:text-stone-500'>
                            {String(item.seriesOrder ?? idx + 1).padStart(
                              2,
                              '0'
                            )}
                          </span>
                          {isCurrent ? (
                            <span className='font-medium text-stone-950 dark:text-stone-100'>
                              {item.title}
                              <span className='ml-2 rounded bg-lime-100/80 px-1.5 py-0.5 text-[11px] text-lime-900 dark:bg-lime-950/60 dark:text-lime-300'>
                                当前阅读
                              </span>
                            </span>
                          ) : (
                            <Link
                              href={`/blog/${item.slug}`}
                              className='text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                            >
                              {item.title}
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ol>

                  {(prevSeriesPost || nextSeriesPost) && (
                    <div className='mt-4 flex items-center justify-between gap-4 border-t border-stone-200/80 pt-3.5 text-xs dark:border-white/10'>
                      {prevSeriesPost ? (
                        <Link
                          href={`/blog/${prevSeriesPost.slug}`}
                          className='inline-flex items-center gap-1.5 truncate text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                        >
                          <ArrowLeft className='h-3.5 w-3.5 shrink-0' />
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
                          className='ml-auto inline-flex items-center gap-1.5 truncate text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                        >
                          <span className='truncate'>
                            下一篇：{nextSeriesPost.title}
                          </span>
                          <ArrowRight className='h-3.5 w-3.5 shrink-0' />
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
              <footer className='mt-12 border-t border-stone-200/80 pt-8 dark:border-white/10'>
                <div className='flex flex-col space-y-4'>
                  <div className='text-sm text-stone-500 dark:text-stone-400'>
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
                      <ArrowLeft className='mr-2 h-4 w-4' />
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
                        className='inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-500 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-white/10 dark:text-stone-400 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-stone-100'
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
                <section className='mt-10 border-t border-stone-200/80 pt-8 dark:border-white/10'>
                  <h2 className='heading-font mb-4 text-sm font-semibold text-stone-900 dark:text-stone-100'>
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
              <div className='mt-12 border-t border-stone-200/80 pt-8 dark:border-white/10'>
                <Comments slug={post.slug} title={post.title} />
              </div>
            </div>

            {/* TOC Sidebar - Sticky inside editorial grid on xl+ */}
            {hasToc && (
              <aside className='hidden xl:block sticky top-24'>
                <TableOfContents content={post.content} position='static' />
              </aside>
            )}
          </div>
        </div>

        {/* Mobile TOC */}
        {hasToc && <MobileTableOfContents content={post.content} />}
      </div>
    </>
  )
}
