import Link from 'next/link'

type AimdayPageProps = {
  title: string
  eyebrow?: string
  intro: string
  children: React.ReactNode
}

export default function AimdayPage({
  title,
  eyebrow = 'Aimday',
  intro,
  children,
}: AimdayPageProps) {
  return (
    <article className='mx-auto max-w-3xl px-6 pt-10 pb-16 sm:pt-12'>
      <Link
        href='/tools'
        className='inline-flex items-center gap-1.5 text-sm font-medium text-lime-700 hover:underline dark:text-lime-400'
      >
        ← {eyebrow}
      </Link>
      <h1 className='mt-3 heading-font text-3xl font-semibold text-stone-950 dark:text-stone-50'>
        {title}
      </h1>
      <p className='mt-4 text-base leading-7 text-stone-600 dark:text-stone-300'>
        {intro}
      </p>
      <div className='mt-10 space-y-8 text-sm leading-7 text-stone-700 dark:text-stone-300'>
        {children}
      </div>
      <div className='mt-12 flex flex-wrap gap-4 text-sm'>
        <Link className='elegant-link' href='/aimday/privacy'>
          Privacy Policy
        </Link>
        <Link className='elegant-link' href='/aimday/terms'>
          Terms of Service
        </Link>
        <Link className='elegant-link' href='/aimday/support'>
          Support
        </Link>
      </div>
    </article>
  )
}
