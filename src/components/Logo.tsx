interface LogoProps {
  className?: string
  size?: number
}

export default function Logo({ className = '', size = 28 }: LogoProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={size}
      height={size}
      viewBox='0 0 32 32'
      fill='none'
      aria-hidden='true'
      className={`shrink-0 transition-transform duration-200 group-hover:-translate-y-px group-active:scale-95 ${className}`}
    >
      <rect
        x='1'
        y='1'
        width='30'
        height='30'
        rx='8'
        className='fill-stone-900 stroke-stone-900/10 dark:fill-stone-900 dark:stroke-white/15'
        strokeWidth='1'
      />
      {/* T */}
      <path
        d='M6.5 10.5H15.5M11 10.5V22'
        stroke='#fafaf9'
        strokeWidth='2.3'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* J */}
      <path
        d='M21 10.5V18.6C21 20.7 19.6 22 17.6 22C16.5 22 15.6 21.5 15.1 20.8'
        stroke='#fafaf9'
        strokeWidth='2.3'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* Signature lime period */}
      <circle cx='25' cy='21.2' r='1.85' fill='#bef264' />
    </svg>
  )
}
