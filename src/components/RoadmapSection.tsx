import { CheckCircle2, CircleDashed, Info } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const PHASES = [
  {
    step: 'Phase 01',
    title: 'Visual Identity & Interactive Demo',
    status: 'ready' as const,
    note: 'You are here — full editorial landing page + working split calculator.',
  },
  {
    step: 'Phase 02',
    title: 'Create & Join Shared Carts',
    status: 'next' as const,
    note: 'Custom squad names, host controls, and simulated invite link flow.',
  },
  {
    step: 'Phase 03',
    title: 'Live Menu & Split Workspace',
    status: 'next' as const,
    note: 'Add/remove mock dishes per member with live GST and fee breakdown.',
  },
  {
    step: 'Phase 04',
    title: 'Campus Checkout Summary',
    status: 'next' as const,
    note: 'Drop-off pin picker and shareable hackathon pitch summary.',
  },
]

export function RoadmapSection() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section id="roadmap" className="scroll-mt-20 bg-cream py-16 sm:py-20">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-plum/10 px-3 py-1 text-xs font-extrabold tracking-wider text-plum uppercase">
              Build Roadmap
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-plum sm:text-4xl">
              Step-by-step towards launch day.
            </h2>
          </div>

          <div className="flex max-w-md items-start gap-2.5 rounded-2xl border border-plum/12 bg-white px-4 py-3 text-xs leading-relaxed text-plum/72 shadow-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <p>
              <strong className="font-bold text-plum">Transparent prototype:</strong> No paid APIs,
              real payments, live Swiggy backend, or live delivery tracking are connected.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((item) => {
            const isReady = item.status === 'ready'
            return (
              <div
                key={item.step}
                className={`rounded-3xl border-2 p-5 transition-transform duration-200 hover:-translate-y-1 ${
                  isReady
                    ? 'border-plum bg-lime text-plum sticker-pop'
                    : 'border-plum/12 bg-white text-plum'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold tracking-wider uppercase ${
                      isReady ? 'text-plum' : 'text-purple'
                    }`}
                  >
                    {item.step}
                  </span>
                  {isReady ? (
                    <CheckCircle2 className="h-5 w-5 text-plum" />
                  ) : (
                    <CircleDashed className="h-5 w-5 text-plum/35" />
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-extrabold leading-snug">
                  {item.title}
                </h3>
                <p
                  className={`mt-1.5 text-xs leading-relaxed font-medium ${
                    isReady ? 'text-plum/80' : 'text-plum/65'
                  }`}
                >
                  {item.note}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
