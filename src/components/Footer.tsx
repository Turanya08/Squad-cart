import { ArrowUp } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import type { DemoTab } from './Navbar'

interface FooterProps {
  onOpenDemo: (tab: DemoTab) => void
}

export function Footer({ onOpenDemo }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-plum-deep pt-14 pb-10 text-white">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-purple/22 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <a href="#top" aria-label="Squad Cart — back to top" className="inline-flex">
              <BrandLogo tone="light" size="md" />
            </a>
            <p className="mt-4 text-sm leading-relaxed font-medium text-white/65">
              Your cravings. Your crew. One cart. Built as an independent student concept prototype
              for the Swiggy Campus Challenge—not affiliated with or endorsed by Swiggy. Sample data
              only, with no real payments, live API integration, or live delivery tracking.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-14">
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-lime uppercase">
                Explore
              </p>
              <ul className="mt-3 space-y-2.5 text-sm font-semibold text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('cart')}
                    className="transition-colors hover:text-lime"
                  >
                    Demo Cart
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('split')}
                    className="transition-colors hover:text-lime"
                  >
                    Split Breakdown
                  </button>
                </li>
                <li>
                  <a href="#chaos-vs-squad" className="transition-colors hover:text-lime">
                    Chaos vs. Squad
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="transition-colors hover:text-lime">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#highlights" className="transition-colors hover:text-lime">
                    The Trio
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="transition-colors hover:text-lime">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-orange uppercase">
                Stack
              </p>
              <div className="mt-3 flex max-w-[13rem] flex-wrap gap-1.5 text-xs font-bold text-white/75">
                <span className="rounded-full border border-white/15 bg-white/6 px-3 py-1">
                  React 19
                </span>
                <span className="rounded-full border border-white/15 bg-white/6 px-3 py-1">
                  TypeScript
                </span>
                <span className="rounded-full border border-white/15 bg-white/6 px-3 py-1">
                  Vite
                </span>
                <span className="rounded-full border border-white/15 bg-white/6 px-3 py-1">
                  Tailwind CSS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized poster footer wordmark */}
        <div
          className="mt-12 select-none overflow-hidden border-t border-white/10 pt-8 text-center"
          aria-hidden="true"
        >
          <p className="font-display text-[clamp(3.2rem,14.2vw,11.5rem)] leading-[0.86] font-extrabold tracking-tighter text-white/[0.08]">
            SQUAD<span className="text-orange/45">CART</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-medium text-white/50">
          <p>Squad Cart · Swiggy Campus Challenge Concept Prototype</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/6 px-3.5 py-1.5 font-bold text-white/80 transition-all hover:border-lime hover:bg-lime hover:text-plum"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
