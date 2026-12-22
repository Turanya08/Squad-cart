interface BrandLogoProps {
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md'
}

export function BrandLogo({ tone = 'light', size = 'md' }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-10 w-10 rounded-xl'
  const textClass =
    size === 'sm'
      ? 'text-lg font-extrabold tracking-tight'
      : 'text-xl font-extrabold tracking-tight'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconBox} relative inline-flex shrink-0 items-center justify-center bg-navy-soft ring-1 ring-white/10`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <path
            d="M7 11.5H10.5L13 23H26.5L29 14.5H12"
            stroke="#FC8019"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="27.5" r="2.2" fill="#D5FA42" />
          <circle cx="24.5" cy="27.5" r="2.2" fill="#D5FA42" />
          <circle cx="22.5" cy="9" r="3" fill="#7048FF" />
          <circle cx="17.5" cy="10.8" r="2.3" fill="#D5FA42" />
        </svg>
      </span>
      <span className={`font-display ${textClass} ${tone === 'light' ? 'text-white' : 'text-navy'}`}>
        Squad<span className="text-orange">Cart</span>
      </span>
    </span>
  )
}
