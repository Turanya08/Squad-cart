import { Sparkles } from 'lucide-react'
import { DEMO_MEMBERS } from '../data/demoSquad'
import { useReveal } from '../hooks/useReveal'
import { formatINR } from '../lib/format'
import { calculateMemberFoodSubtotal } from '../lib/splitCalculator'
import { LiveCartPreview } from './LiveCartPreview'
import type { DemoTab } from './Navbar'

const BIRYANI_PRICE = calculateMemberFoodSubtotal(DEMO_MEMBERS[2].items).subtotal
const NACHOS_PAIR_PRICE = calculateMemberFoodSubtotal(DEMO_MEMBERS[3].items).subtotal

interface DemoShowcaseProps {
  demoTab: DemoTab
  onTabChange: (tab: DemoTab) => void
  pulseKey: number
}

export function DemoShowcase({ demoTab, onTabChange, pulseKey }: DemoShowcaseProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section className="relative overflow-hidden bg-cream pt-18 pb-20 sm:pt-22 sm:pb-24 lg:pt-26 lg:pb-28">
      <div className="cream-dots pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-16 -left-24 h-80 w-80 rounded-full bg-orange/14 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-10 h-80 w-80 rounded-full bg-purple/14 blur-[110px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial headline + angled food collage */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3.5 py-1 text-xs font-extrabold tracking-wider text-lime uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Demo
            </span>

            <h2 className="mt-5 font-display text-4xl leading-[1.02] font-extrabold text-plum sm:text-5xl">
              Play with a real{' '}
              <span className="inline-block -rotate-1 rounded-2xl bg-orange px-3 py-0.5 text-white">
                hostel cart
              </span>
              .
            </h2>

            <p className="mt-5 text-base leading-relaxed font-medium text-plum/72">
              Toggle friends in and out, switch between cart items and exact rupee math, or copy a
              WhatsApp-ready split summary. Every dish and number below is sample demo data.
            </p>

            {/* Asymmetric editorial food photo collage */}
            <div className="relative mt-9 grid grid-cols-2 gap-4">
              <figure className="group overflow-hidden rounded-[26px] border-2 border-plum bg-plum shadow-[var(--shadow-soft)] -rotate-2 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/images/biryani-bowl.jpg"
                  alt="Steaming Hyderabadi veg biryani bowl with raita (sample dish)"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="flex items-center justify-between gap-2 bg-plum px-3.5 py-2.5 text-white">
                  <span className="truncate font-display text-xs font-bold">Veg Biryani</span>
                  <span className="tabular-nums shrink-0 rounded-full bg-lime px-2 py-0.5 text-[10px] font-extrabold text-plum">
                    {formatINR(BIRYANI_PRICE)}
                  </span>
                </figcaption>
              </figure>

              <figure className="group mt-7 overflow-hidden rounded-[26px] border-2 border-plum bg-white shadow-[var(--shadow-soft)] rotate-2 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/images/nachos-share.jpg"
                  alt="Loaded cheese nachos beside frosted masala lemonade (sample dish)"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="flex items-center justify-between gap-2 bg-orange px-3.5 py-2.5 text-white">
                  <span className="truncate font-display text-xs font-bold">Nachos + Lime</span>
                  <span className="tabular-nums shrink-0 rounded-full bg-plum px-2 py-0.5 text-[10px] font-extrabold text-lime">
                    {formatINR(NACHOS_PAIR_PRICE)}
                  </span>
                </figcaption>
              </figure>

              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-plum/15 bg-white/80 px-4 py-2.5 text-[11px] font-semibold text-plum/65 backdrop-blur-sm">
                <span>Sample photography &amp; prices for demonstration only.</span>
                <span className="font-extrabold text-purple uppercase">Zero live API</span>
              </div>
            </div>
          </div>

          {/* Right interactive live cart mockup */}
          <div className="lg:col-span-7 lg:pl-4">
            <LiveCartPreview
              activeTab={demoTab}
              onTabChange={onTabChange}
              pulseKey={pulseKey}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
