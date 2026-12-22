import { ArrowDownRight, Calculator, Flame, MapPin, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { DEMO_CART, DEMO_MEMBERS } from '../data/demoSquad'
import { formatINR } from '../lib/format'
import { calculateSquadSplit } from '../lib/splitCalculator'
import { SquadJoinTicker } from './SquadJoinTicker'
import type { DemoTab } from './Navbar'

const HERO_SPLIT = calculateSquadSplit(DEMO_MEMBERS, {
  deliveryFee: DEMO_CART.deliveryFee,
  platformFee: DEMO_CART.platformFee,
  gstRate: DEMO_CART.gstRate,
  individualDeliveryFee: DEMO_CART.individualDeliveryFee,
})

interface HeroProps {
  onOpenDemo: (tab: DemoTab) => void
}

export function Hero({ onOpenDemo }: HeroProps) {
  return (
    <section
      id="top"
      className="relative -mt-20 overflow-hidden bg-plum-deep pt-28 pb-20 text-white sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Dramatic editorial color wash */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[34rem] w-[34rem] rounded-full bg-purple/38 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 -right-28 h-[34rem] w-[34rem] rounded-full bg-orange/32 blur-[135px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-lime/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left oversized editorial typography */}
        <div className="lg:col-span-6">
          <div className="animate-hero-in">
            <SquadJoinTicker />
          </div>

          <h1 className="animate-hero-delay-1 mt-7 font-display text-[3rem] leading-[0.98] font-extrabold tracking-tight text-white sm:text-[4.25rem] xl:text-[4.9rem]">
            Your cravings.
            <br />
            Your{' '}
            <span className="relative inline-block text-orange">
              crew.
              <svg
                viewBox="0 0 180 18"
                className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full text-orange"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 13C48 4 128 3 177 11"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            <span className="sticker-pop mt-2 inline-block -rotate-2 rounded-3xl bg-lime px-5 py-1 text-plum sm:px-6">
              One cart.
            </span>
          </h1>

          <p className="animate-hero-delay-2 mt-7 max-w-lg text-base leading-relaxed font-medium text-white/78 sm:text-lg">
            Built for hostel wings, exam-night munchies, and chaotic group chats. Share one link,
            let everyone add their own food, auto-split every rupee, and get one consolidated campus
            drop-off.
          </p>

          <div className="animate-hero-delay-2 mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onOpenDemo('split')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-4 text-sm font-extrabold text-white shadow-[var(--shadow-glow-orange)] transition-all hover:-translate-y-0.5 hover:bg-orange-hot sm:text-base"
            >
              <Calculator className="h-4.5 w-4.5" />
              Try Split Preview
              <ArrowDownRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenDemo('cart')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-lime/50 hover:bg-white/14 sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-lime" />
              See Shared Cart
            </button>
          </div>

          <div className="animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/62">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-lime" />
              Zero calculators
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-orange" />
              Exact rupee splits
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-purple-electric" />
              Single hostel pin
            </span>
          </div>

          <p className="animate-hero-delay-3 mt-6 flex max-w-lg items-start gap-2 text-[11px] leading-relaxed font-medium text-white/48">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/80" />
            <span>
              Swiggy Campus Challenge independent concept — sample data only, no real payments,
              live API, or delivery tracking.
            </span>
          </p>
        </div>

        {/* Right dramatic food photography + floating UI stickers */}
        <div className="animate-hero-delay-2 relative lg:col-span-6 lg:pl-4">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Electric purple offset backing plate */}
            <div
              className="pointer-events-none absolute -inset-2 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-purple via-orange to-lime opacity-85 sm:-inset-3"
              aria-hidden="true"
            />

            {/* Main hero food photo card */}
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-white/20 bg-plum shadow-[var(--shadow-poster)] -rotate-1 transition-transform duration-500 hover:rotate-0">
              <img
                src="/images/hero-feast.jpg"
                alt="Late-night hostel food spread with paneer kathi roll, cheesy masala maggi, garlic breadsticks, and iced cold coffee"
                className="aspect-[4/3] w-full object-cover"
              />
              {/* Bottom editorial caption gradient */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-deep/92 via-plum-deep/45 to-transparent p-4 pt-16 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-lime uppercase backdrop-blur-md">
                      Sample Squad Drop · SQD-C402
                    </span>
                    <p className="mt-1.5 font-display text-lg leading-tight font-extrabold text-white sm:text-xl">
                      Hostel Block C · Midnight Feast
                    </p>
                  </div>
                  <div className="rounded-2xl bg-plum-deep/85 px-3 py-1.5 text-right ring-1 ring-white/15 backdrop-blur-md">
                    <p className="text-[9px] font-bold tracking-wider text-white/60 uppercase">
                      Demo Total
                    </p>
                    <p className="tabular-nums font-display text-base font-extrabold text-lime">
                      {formatINR(HERO_SPLIT.grandTotal)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating neon-lime circular seal */}
            <div
              style={{ ['--float-rot' as string]: '10deg' }}
              className="animate-float sticker-pop absolute -top-5 -right-2 z-20 flex h-22 w-22 flex-col items-center justify-center rounded-full bg-lime text-center text-plum sm:-top-7 sm:-right-6 sm:h-25 sm:w-25"
            >
              <span className="font-display text-lg leading-none font-extrabold sm:text-xl">
                1 DROP
              </span>
              <span className="mt-0.5 text-[9px] font-extrabold tracking-wider uppercase sm:text-[10px]">
                0 IOU Drama
              </span>
            </div>

            {/* Floating glass fee-split pill */}
            <div
              style={{ ['--float-rot' as string]: '-3deg' }}
              className="animate-float-slow absolute -bottom-5 -left-2 z-20 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-plum/90 px-4 py-2.5 text-white shadow-2xl backdrop-blur-xl sm:-bottom-6 sm:-left-6"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange text-sm font-extrabold text-white">
                ÷{HERO_SPLIT.memberCount}
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-white/60 uppercase">
                  Demo Fee Split
                </p>
                <p className="tabular-nums font-display text-sm font-extrabold text-white">
                  {formatINR(HERO_SPLIT.totalFee)} fee →{' '}
                  <span className="text-lime">{formatINR(HERO_SPLIT.baseFeePerMember)} each</span>
                </p>
              </div>
            </div>

            {/* Decorative orange spark pill */}
            <div
              className="pointer-events-none absolute top-1/3 -left-4 hidden items-center gap-1 rounded-full bg-orange px-3 py-1 text-[11px] font-extrabold text-white shadow-lg -rotate-6 sm:inline-flex"
              aria-hidden="true"
            >
              <Flame className="h-3.5 w-3.5" />
              4 cravings in
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
