import { Suspense } from 'react'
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
    <main className='max-w-4xl mx-auto px-6 sm:px-8 pt-8 pb-16'>
      {/* 页面标题和描述 - 简洁版本 */}
      <div className='mb-8'>
        <h1 className='heading-font text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100'>
          博客
        </h1>
        <p className='text-sm text-gray-600 dark:text-gray-400'>
          共 {allPosts.length} 篇文章
          {categories.length > 0 && ` · ${categories.length} 个主题`}
          {seriesList.length > 0 && ` · ${seriesList.length} 个专栏`}
        </p>
      </div>

      {/* 主题分类 + 系列专栏 + 文章列表 */}
      {allPosts.length > 0 ? (
        <Suspense
          fallback={
            <div className='py-8 text-sm text-gray-500'>加载文章列表中...</div>
          }
        >
          <BlogExplorer
            posts={allPosts}
            categories={categories}
            seriesList={seriesList}
          />
        </Suspense>
      ) : (
        <section className='text-center py-16'>
          <div className='space-y-4'>
            <h2 className='heading-font text-lg font-medium text-gray-900 dark:text-gray-100'>
              还没有文章
            </h2>
            <p className='text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-md mx-auto'>
              这里将展示所有的博客文章。请稍后再来查看精彩内容。
            </p>
          </div>
        </section>
      )}

      {/* 标签云 */}
      {allTags.length > 0 && (
        <div className='mt-12 pt-8 border-t border-gray-200 dark:border-gray-800'>
          <h2 className='heading-font text-sm font-medium mb-4 text-gray-900 dark:text-gray-100'>
            全部标签
          </h2>
          <TagCloud maxTags={20} />
        </div>
      )}

      {/* 文章统计 */}
      {allPosts.length > 0 && (
        <div className='mt-8 pt-6 border-t border-gray-100 dark:border-gray-800/80 text-center'>
          <p className='text-xs text-gray-500 dark:text-gray-500'>
            共 {allPosts.length} 篇文章 · {categories.length} 个主题 ·{' '}
            {allTags.length} 个标签
          </p>
        </div>
      )}
    </main>
  )
}
