import { ArrowUpRight, MapPin, ShoppingBag, Split } from 'lucide-react'
import { DEMO_CART, DEMO_MEMBERS } from '../data/demoSquad'
import { useReveal } from '../hooks/useReveal'
import { formatINR } from '../lib/format'
import { calculateSquadSplit } from '../lib/splitCalculator'
import type { DemoTab } from './Navbar'

interface FeaturePillarsProps {
  onOpenDemo: (tab: DemoTab) => void
}

const SAMPLE_PINS = ['Block C Gate', 'Library Quad', 'Main Canteen', 'Sports Complex']

const DOT_CLASS_MAP = {
  orange: 'bg-orange',
  purple: 'bg-purple',
  lime: 'bg-lime',
  cream: 'bg-plum',
} as const

const TRIO_SPLIT = calculateSquadSplit(DEMO_MEMBERS, {
  deliveryFee: DEMO_CART.deliveryFee,
  platformFee: DEMO_CART.platformFee,
  gstRate: DEMO_CART.gstRate,
  individualDeliveryFee: DEMO_CART.individualDeliveryFee,
})

const SAMPLE_SPLIT_CHIPS = TRIO_SPLIT.members.map((row) => ({
  label: row.member.name,
  amount: formatINR(row.finalAmount),
  dot: DOT_CLASS_MAP[row.member.accent],
}))

export function FeaturePillars({ onOpenDemo }: FeaturePillarsProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="highlights"
      className="relative scroll-mt-20 overflow-hidden bg-plum py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-purple/30 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange/22 blur-[120px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-lime/35 bg-lime/12 px-3.5 py-1 text-xs font-extrabold tracking-wider text-lime uppercase">
              The Squad Cart Trio
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold text-white sm:text-5xl">
              Three promises. <span className="text-orange">Zero compromise.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenDemo('split')}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-sm font-bold text-white transition-all hover:border-lime hover:bg-lime hover:text-plum"
          >
            Inspect live split math
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Asymmetric editorial 3-pillar spread */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Pillar 1: One shared cart */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-[2.2rem] border-2 border-white/15 bg-plum-mid shadow-[var(--shadow-poster)] transition-transform duration-300 hover:-translate-y-1.5 lg:col-span-7">
            <div className="grid h-full sm:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple text-white shadow-[var(--shadow-glow-purple)]">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-extrabold tracking-widest text-lime uppercase">
                    01 · One shared cart
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-[1.06] font-extrabold text-white sm:text-4xl">
                    Every craving drops into one bag.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed font-medium text-white/75 sm:text-base">
                    No more forwarding menu screenshots across chats. One link brings your entire
                    hostel floor into a single organized cart.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
                    Shareable link
                  </span>
                  <span className="rounded-full bg-lime px-3 py-1 text-plum">
                    Host + crew items
                  </span>
                </div>
              </div>

              <div className="relative min-h-56 overflow-hidden sm:col-span-5">
                <img
                  src="/images/paneer-roll.jpg"
                  alt="Charred paneer tikka kathi rolls sliced diagonally with mint chutney (sample dish)"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 rounded-full bg-plum-deep/85 px-3 py-1 text-[10px] font-bold tracking-wider text-lime uppercase backdrop-blur-md">
                  Sample Dish · {formatINR(DEMO_MEMBERS[0].items[0].price)}
                </span>
              </div>
            </div>
          </article>

          {/* Pillar 2: Individual payments */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-[2.2rem] border-2 border-plum bg-cream p-7 text-plum shadow-[var(--shadow-poster)] transition-transform duration-300 hover:-translate-y-1.5 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-plum text-lime">
                  <Split className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-lime px-3 py-1 text-[10px] font-extrabold tracking-wider text-plum uppercase">
                  Sample Calculation
                </span>
              </div>

              <p className="mt-6 text-xs font-extrabold tracking-widest text-purple uppercase">
                02 · Individual payments
              </p>
              <h3 className="mt-2 font-display text-3xl leading-[1.06] font-extrabold text-plum">
                Everyone sees their exact share.
              </h3>
              <p className="mt-3 text-sm leading-relaxed font-medium text-plum/72">
                Food subtotals, 5% demo GST, and shared delivery fees are split automatically down
                to exact integer rupees.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_SPLIT_CHIPS.map((chip) => (
                  <div
                    key={chip.label}
                    className="flex items-center justify-between rounded-2xl border border-plum/12 bg-white px-3 py-2 shadow-xs"
                  >
                    <span className="flex items-center gap-1.5 text-xs font-bold text-plum">
                      <span className={`h-2.5 w-2.5 rounded-full ${chip.dot}`} aria-hidden="true" />
                      {chip.label}
                    </span>
                    <span className="tabular-nums font-display text-sm font-extrabold text-plum">
                      {chip.amount}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-semibold text-plum/55">
                Demo preview only — no real payment processing connected.
              </p>
            </div>
          </article>

          {/* Pillar 3: One campus delivery (wide horizontal poster) */}
          <article className="group relative overflow-hidden rounded-[2.2rem] border-2 border-plum bg-orange text-white shadow-[var(--shadow-glow-orange)] transition-transform duration-300 hover:-translate-y-1.5 lg:col-span-12">
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative p-7 sm:p-9 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-plum text-lime">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/22 px-3 py-1 text-xs font-extrabold tracking-wider text-white uppercase">
                    03 · One campus delivery
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl leading-[1.04] font-extrabold text-white sm:text-4xl lg:text-[2.85rem]">
                  One pin. One run.
                  <br />
                  The whole hostel eats together.
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-white/92 sm:text-base">
                  Skip duplicate riders and delivery fees. Consolidate your squad’s order to one
                  familiar campus landmark—clearly illustrated with example campus drop-off pins.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {SAMPLE_PINS.map((pin) => (
                    <span
                      key={pin}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-plum/20 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-xs"
                    >
                      <MapPin className="h-3.5 w-3.5 text-lime" />
                      {pin}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative h-64 overflow-hidden lg:col-span-5 lg:h-full lg:min-h-72">
                <img
                  src="/images/biryani-bowl.jpg"
                  alt="Steaming Hyderabadi veg biryani bowl in ceramic bowl (sample dish)"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-orange/65 via-transparent to-transparent lg:from-orange/45"
                  aria-hidden="true"
                />
                <div className="sticker-pop absolute right-4 bottom-4 rounded-2xl bg-lime px-4 py-2 text-plum">
                  <p className="text-[10px] font-extrabold tracking-wider uppercase">
                    Demo Fee Split
                  </p>
                  <p className="tabular-nums font-display text-base font-extrabold">
                    {formatINR(TRIO_SPLIT.totalFee)} ÷ {TRIO_SPLIT.memberCount} ={' '}
                    {formatINR(TRIO_SPLIT.baseFeePerMember)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
