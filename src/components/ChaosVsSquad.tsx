import { AlertCircle, CheckCircle2, Frown, MessageSquareWarning, Sparkles, XCircle } from 'lucide-react'
import { DEMO_CART, DEMO_MEMBERS } from '../data/demoSquad'
import { useReveal } from '../hooks/useReveal'
import { formatINR } from '../lib/format'
import { calculateSquadSplit } from '../lib/splitCalculator'

const CHAOS_SPLIT = calculateSquadSplit(DEMO_MEMBERS, {
  deliveryFee: DEMO_CART.deliveryFee,
  platformFee: DEMO_CART.platformFee,
  gstRate: DEMO_CART.gstRate,
  individualDeliveryFee: DEMO_CART.individualDeliveryFee,
})
const SOLO_DELIVERY_TOTAL = CHAOS_SPLIT.memberCount * DEMO_CART.individualDeliveryFee
const DELIVERY_ONLY_PER_MEMBER = Math.round(DEMO_CART.deliveryFee / CHAOS_SPLIT.memberCount)

const CHAOS_POINTS = [
  {
    sender: 'Rahul · 11:42 PM',
    text: 'Bro who ordered the extra garlic bread? Was that you or Dev?',
  },
  {
    sender: 'Diya · 11:44 PM',
    text: 'I forgot to add my cold coffee, wait lemme order separately 😩',
  },
  {
    sender: 'Host · 11:51 PM',
    text: 'Paid ₹1,240 on my card… please UPI me your share + tax + delivery??',
  },
]

const CHAOS_LOSSES = [
  `${CHAOS_SPLIT.memberCount} separate ${formatINR(DEMO_CART.individualDeliveryFee)} delivery fees = ${formatINR(SOLO_DELIVERY_TOTAL)} gone (demo)`,
  'Awkward screenshot chasing for days',
  `Riders calling ${CHAOS_SPLIT.memberCount} different rooms at the gate`,
]

const SQUAD_WINS = [
  {
    title: 'One link in the group chat',
    detail: 'Friends tap in and drop their own items — zero copy-pasting orders.',
  },
  {
    title: 'Exact rupee math, automatically',
    detail: `Food, ${Math.round(DEMO_CART.gstRate * 100)}% demo GST, and shared fees calculated down to the exact rupee.`,
  },
  {
    title: 'One shared campus delivery fee',
    detail: `Example: ${formatINR(DEMO_CART.deliveryFee)} delivery split ${CHAOS_SPLIT.memberCount} ways is ${formatINR(DELIVERY_ONLY_PER_MEMBER)} each instead of ${formatINR(DEMO_CART.individualDeliveryFee)} each.`,
  },
  {
    title: 'One consolidated hostel drop-off',
    detail: `One bag, one handoff at ${DEMO_CART.dropOff}, zero confused riders.`,
  },
]

export function ChaosVsSquad() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="chaos-vs-squad"
      className="relative scroll-mt-20 overflow-hidden bg-plum-deep py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-orange/18 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple/30 blur-[130px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/20 px-3.5 py-1 text-xs font-extrabold tracking-wider text-orange uppercase ring-1 ring-orange/35">
              <MessageSquareWarning className="h-3.5 w-3.5" />
              Why Students Switch
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.04] font-extrabold text-white sm:text-5xl">
              Group chat chaos vs.{' '}
              <span className="text-lime">the Squad Cart way.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed font-medium text-white/68">
            Illustrative comparison showing how consolidating hostel orders cuts out manual math
            and duplicate fees.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left: Chaos ordering separately */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-transform duration-300 hover:rotate-0 sm:p-8 lg:col-span-5 lg:-rotate-1">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/75">
                  <Frown className="h-3.5 w-3.5 text-orange" />
                  Ordering Separately
                </span>
                <XCircle className="h-6 w-6 text-orange/80" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold text-white/95">
                The 11:45 PM screenshot spiral.
              </h3>

              {/* Playful chaotic chat bubbles */}
              <div className="mt-6 space-y-3">
                {CHAOS_POINTS.map((msg, i) => (
                  <div
                    key={msg.sender}
                    className={`rounded-2xl border border-white/10 bg-plum-deep/75 px-4 py-3 text-sm text-white/80 ${
                      i === 1 ? 'ml-5 -rotate-1 border-orange/25' : i === 2 ? 'mr-3 rotate-1' : '-rotate-[0.5deg]'
                    }`}
                  >
                    <p className="text-[10px] font-bold tracking-wider text-orange/85 uppercase">
                      {msg.sender}
                    </p>
                    <p className="mt-1 font-medium leading-snug">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-7 space-y-2.5 border-t border-white/10 pt-5">
              {CHAOS_LOSSES.map((loss) => (
                <li key={loss} className="flex items-start gap-2.5 text-xs font-semibold text-white/65 sm:text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  <span>{loss}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Right: Squad Cart electric solution */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-lime/80 bg-gradient-to-br from-purple via-purple-hover to-plum-mid p-6 text-white shadow-[var(--shadow-glow-purple)] transition-transform duration-300 hover:rotate-0 sm:p-8 lg:col-span-7 lg:rotate-[0.8deg]">
            <div
              className="noise-sheen pointer-events-none absolute inset-0 opacity-45"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-lime/25 blur-[70px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1 text-xs font-extrabold tracking-wide text-plum uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  With Squad Cart
                </span>
                <span className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-bold text-white uppercase">
                  No more IOU drama
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl leading-[1.06] font-extrabold text-white sm:text-4xl">
                One clean drop.
                <br />
                <span className="text-lime">Zero awkward follow-ups.</span>
              </h3>

              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {SQUAD_WINS.map((win) => (
                  <div
                    key={win.title}
                    className="rounded-2xl border border-white/18 bg-plum-deep/45 p-4 backdrop-blur-md transition-colors hover:bg-plum-deep/65"
                  >
                    <CheckCircle2 className="h-5 w-5 text-lime" />
                    <h4 className="mt-3 font-display text-base font-extrabold text-white">
                      {win.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed font-medium text-white/78">
                      {win.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-lime/35 bg-lime px-5 py-3.5 text-plum">
              <span className="font-display text-sm font-extrabold sm:text-base">
                Example savings: {CHAOS_SPLIT.memberCount}×{formatINR(DEMO_CART.individualDeliveryFee)} solo vs. 1×{formatINR(CHAOS_SPLIT.deliveryFee)} squad
              </span>
              <span className="tabular-nums rounded-full bg-plum px-3.5 py-1 font-display text-sm font-extrabold text-lime">
                {formatINR(CHAOS_SPLIT.estimatedDeliverySavings)} saved (demo)
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
