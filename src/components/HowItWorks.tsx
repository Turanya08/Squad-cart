import { Calculator, Link2, MapPinCheck, ShoppingBag } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const STEPS = [
  {
    number: '01',
    title: 'Spin up a squad cart',
    description:
      'Name your late-night run, pick a sample restaurant, and lock a campus drop-off pin like Hostel Block C Gate.',
    icon: ShoppingBag,
    cardClass: 'bg-orange text-white lg:mt-0',
    iconClass: 'bg-white text-orange',
    numClass: 'text-white/30',
    offset: 'lg:-rotate-1',
  },
  {
    number: '02',
    title: 'Drop one invite link',
    description:
      'Share the code in your hostel WhatsApp or floor Discord. Friends hop in with zero forwarding chaos.',
    icon: Link2,
    cardClass: 'bg-purple text-white lg:mt-10',
    iconClass: 'bg-lime text-plum',
    numClass: 'text-white/25',
    offset: 'lg:rotate-1',
  },
  {
    number: '03',
    title: 'Auto-split to the rupee',
    description:
      'Everyone adds what they crave. Squad Cart calculates food totals, tax, and shared delivery fees automatically.',
    icon: Calculator,
    cardClass: 'bg-lime text-plum lg:mt-2',
    iconClass: 'bg-plum text-lime',
    numClass: 'text-plum/22',
    offset: 'lg:-rotate-1',
  },
  {
    number: '04',
    title: 'One hostel gate drop',
    description:
      'Consolidate the whole wing into a single delivery to the main gate, library steps, or canteen lobby.',
    icon: MapPinCheck,
    cardClass: 'bg-plum text-white lg:mt-12',
    iconClass: 'bg-orange text-white',
    numClass: 'text-white/20',
    offset: 'lg:rotate-1',
  },
]

export function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="cream-dots pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-purple/15 blur-[100px]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-5 sm:px-8 reveal-base ${visible ? 'reveal-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-orange px-3.5 py-1 text-xs font-extrabold tracking-wider text-white uppercase">
            How Squad Cart Works
          </span>
          <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold text-plum sm:text-5xl">
            Four taps from hungry to{' '}
            <span className="text-purple">delivered together.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className={`group sticker-pop flex flex-col justify-between rounded-[2rem] border-2 border-plum p-6 transition-all duration-300 hover:-translate-y-2 hover:rotate-0 sm:p-7 ${step.cardClass} ${step.offset}`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${step.iconClass}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className={`font-display text-5xl leading-none font-extrabold ${step.numClass}`}>
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl leading-tight font-extrabold">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed font-medium ${
                      step.cardClass.includes('bg-lime') ? 'text-plum/80' : 'text-white/85'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  className={`mt-6 h-1.5 w-14 rounded-full transition-all duration-300 group-hover:w-full ${
                    step.cardClass.includes('bg-lime') ? 'bg-plum/25' : 'bg-white/30'
                  }`}
                  aria-hidden="true"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
