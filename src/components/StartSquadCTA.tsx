import { ArrowUpRight, Calculator, Sparkles } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import type { DemoTab } from './Navbar'

interface StartSquadCTAProps {
  onOpenDemo: (tab: DemoTab) => void
}

export function StartSquadCTA({ onOpenDemo }: StartSquadCTAProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="relative overflow-hidden bg-cream pb-20 sm:pb-24 lg:pb-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="relative overflow-hidden rounded-[2.6rem] border-2 border-plum bg-gradient-to-br from-orange via-orange-hot to-purple p-8 text-white shadow-[var(--shadow-poster)] sm:p-12 lg:p-16">
          <div className="noise-sheen pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-lime/30 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="sticker-pop inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-lime px-4 py-1 text-xs font-extrabold tracking-wider text-plum uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Ready for Midnight Cravings?
              </span>

              <h2 className="mt-6 font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[4rem]">
                Start your first squad.
                <br />
                <span className="text-lime">Ditch the calculator.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed font-medium text-white/90 sm:text-lg">
                Try the interactive demo cart above to see how one hostel order splits cleanly to
                the exact rupee before we unlock full cart creation in Phase 2.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => onOpenDemo('cart')}
                  className="sticker-pop inline-flex items-center justify-center gap-2 rounded-full bg-plum px-8 py-4 text-sm font-extrabold text-lime transition-all hover:-translate-y-1 hover:bg-plum-deep sm:text-base"
                >
                  Open Demo Cart
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDemo('split')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 bg-white/15 px-7 py-4 text-sm font-extrabold text-white backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white/25 sm:text-base"
                >
                  <Calculator className="h-4.5 w-4.5" />
                  Explore Split Math
                </button>
              </div>
            </div>

            {/* Playful stacked food Polaroid collage */}
            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <div className="relative h-64 w-64">
                <img
                  src="/images/nachos-share.jpg"
                  alt="Loaded cheese nachos with masala lemonade (sample food)"
                  className="absolute top-0 left-0 h-44 w-44 -rotate-6 rounded-[1.8rem] border-4 border-white object-cover shadow-2xl transition-transform duration-300 hover:rotate-0"
                />
                <img
                  src="/images/paneer-roll.jpg"
                  alt="Paneer tikka kathi rolls (sample food)"
                  className="absolute right-0 bottom-0 h-44 w-44 rotate-6 rounded-[1.8rem] border-4 border-lime object-cover shadow-2xl transition-transform duration-300 hover:rotate-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
