import BlogExplorer from '@/components/BlogExplorer'
import TagCloud from '@/components/TagCloud'
import {
  getAllCategories,
  getAllPosts,
  getAllSeries,
  getAllTags,
} from '@/lib/blog'

export const metadata = {
  title: '博客',
  description: '所有博客文章、主题分类与系列专栏',
  alternates: {
    canonical: 'https://www.talljack.me/blog',
  },
}

export default async function BlogPage() {
  const [allPosts, allTags, categories, seriesList] = await Promise.all([
    getAllPosts(),
    getAllTags(),
    getAllCategories(),
    getAllSeries(),
  ])

  return (
    <div className='mx-auto max-w-5xl px-6 pb-20 sm:px-8'>
      <header className='border-b border-stone-300/70 pb-10 pt-8 dark:border-white/10 md:pt-12'>
        <p className='code-font text-xs font-medium tracking-[0.16em] text-stone-500 dark:text-stone-400'>
          WRITING &amp; NOTES · {allPosts.length} ARTICLES
          {seriesList.length > 0 ? ` · ${seriesList.length} SERIES` : ''}
        </p>
        <h1 className='heading-font mt-3 text-3xl font-semibold tracking-[-0.02em] text-stone-950 dark:text-stone-100 sm:text-4xl'>
          构建笔记与技术长文
        </h1>
        <p className='mt-4 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300'>
          围绕从零训练大模型、AI Agent 工程实践与独立 App
          研发的真实记录——只写亲手跑过代码、有一手日志与数据支撑的复盘。
        </p>
      </header>

      <div className='mt-10 max-w-3xl'>
        {allPosts.length > 0 ? (
          <BlogExplorer
            posts={allPosts}
            categories={categories}
            seriesList={seriesList}
          />
        ) : (
          <section className='py-16 text-center'>
            <div className='space-y-3'>
              <h2 className='heading-font text-lg font-medium text-stone-900 dark:text-stone-100'>
                还没有文章
              </h2>
              <p className='mx-auto max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-400'>
                这里将展示所有的博客文章，稍后再来查看。
              </p>
            </div>
          </section>
        )}

        {allTags.length > 0 && (
          <section className='mt-14 border-t border-stone-300/70 pt-10 dark:border-white/10'>
            <div className='mb-4 flex items-baseline justify-between gap-3'>
              <h2 className='heading-font text-sm font-semibold text-stone-950 dark:text-stone-100'>
                全部标签
              </h2>
              <span className='code-font text-[11px] text-stone-400 dark:text-stone-500'>
                {allTags.length} TAGS
              </span>
            </div>
            <TagCloud maxTags={24} showCount={true} />
          </section>
        )}
      </div>
    </div>
  )
}
