const ITEMS = [
  'ONE CART',
  'YOUR CREW',
  'ZERO CALCULATORS',
  'SPLIT TO THE RUPEE',
  'HOSTEL GATE DELIVERY',
  'NO MORE IOU SCREENSHOTS',
]

export function MarqueeRibbon() {
  return (
    <div className="relative z-20 -my-5 overflow-hidden bg-cream py-3" aria-hidden="true">
      <div className="-mx-4 -rotate-1 border-y-2 border-plum bg-lime py-3 shadow-[0_12px_30px_-14px_rgba(20,14,32,0.4)]">
        <div className="animate-marquee items-center gap-8">
          {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 font-display text-sm font-extrabold tracking-wide text-plum uppercase sm:text-base"
            >
              <span>{item}</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
