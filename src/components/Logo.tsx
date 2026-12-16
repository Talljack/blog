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
        x='0.5'
        y='0.5'
        width='31'
        height='31'
        rx='8'
        className='fill-stone-900 stroke-stone-900/10 dark:fill-[#22201e] dark:stroke-white/15'
        strokeWidth='1'
      />
      <path
        d='M8.5 10.5L15.2 16L8.5 21.5'
        stroke='#FAFAF9'
        strokeWidth='3'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <rect x='16.5' y='19.5' width='7.5' height='3' rx='1.5' fill='#BEF264' />
    </svg>
  )
}
