import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export type DemoTab = 'cart' | 'split'

interface NavbarProps {
  onOpenDemo: (tab: DemoTab) => void
}

const NAV_LINKS = [
  { id: 'chaos-vs-squad', label: 'Why switch', href: '#chaos-vs-squad' },
  { id: 'how-it-works', label: 'How it works', href: '#how-it-works' },
  { id: 'highlights', label: 'The trio', href: '#highlights' },
  { id: 'roadmap', label: 'Roadmap', href: '#roadmap' },
]

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollMarker = window.scrollY + 150
      let current = ''
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id)
        if (section && section.offsetTop <= scrollMarker) {
          current = link.id
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handlePreviewClick = () => {
    setMobileOpen(false)
    onOpenDemo('cart')
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex h-15 items-center justify-between gap-3 rounded-full border px-4 transition-all duration-300 sm:h-16 sm:px-5 ${
              scrolled
                ? 'border-white/18 bg-plum-deep/90 shadow-[0_20px_50px_-20px_rgba(10,6,20,0.8)] backdrop-blur-xl'
                : 'border-white/12 bg-plum/65 backdrop-blur-lg'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <a
                href="#top"
                aria-label="Squad Cart — back to top"
                onClick={() => setMobileOpen(false)}
                className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                <BrandLogo tone="light" size="sm" />
              </a>
              <span className="hidden shrink-0 rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-plum uppercase sm:inline-flex">
                Campus Drop
              </span>
            </div>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-lime text-plum'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 md:flex">
              <button
                type="button"
                onClick={handlePreviewClick}
                className="group inline-flex items-center gap-1.5 rounded-full bg-orange px-5 py-2.5 text-sm font-extrabold text-white shadow-[var(--shadow-glow-orange)] transition-all hover:-translate-y-0.5 hover:bg-orange-hot active:translate-y-0"
              >
                Preview Demo Cart
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/8 text-white transition-colors hover:bg-white/15 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-plum-deep/75 backdrop-blur-xs md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="animate-panel-in fixed inset-x-4 top-22 z-50 rounded-3xl border border-white/15 bg-plum p-5 shadow-2xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold transition-colors ${
                      isActive ? 'bg-lime text-plum' : 'text-white/90 hover:bg-white/8'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-plum" aria-hidden="true" />
                    )}
                  </a>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={handlePreviewClick}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-orange px-5 py-3.5 text-sm font-extrabold text-white shadow-[var(--shadow-glow-orange)] transition-colors hover:bg-orange-hot"
            >
              Preview Demo Cart
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </>
  )
}
