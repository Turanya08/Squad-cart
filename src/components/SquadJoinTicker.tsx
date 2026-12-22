import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

const JOIN_EVENTS = [
  { initials: 'AR', name: 'Aarav', action: 'started Block C cart', badge: 'C-204', color: 'bg-orange text-white' },
  { initials: 'MK', name: 'Meera', action: 'added Cheesy Maggi', badge: 'C-311', color: 'bg-purple text-white' },
  { initials: 'RS', name: 'Rohan', action: 'joined with Veg Biryani', badge: 'C-209', color: 'bg-lime text-plum' },
  { initials: 'AN', name: 'Ananya', action: 'dropped Loaded Nachos', badge: 'C-402', color: 'bg-cream text-plum' },
]

export function SquadJoinTicker() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % JOIN_EVENTS.length)
    }, 3400)

    return () => window.clearInterval(timer)
  }, [])

  const event = JOIN_EVENTS[index]

  return (
    <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pr-4 pl-1.5 backdrop-blur-md">
      {/* Overlapping crew avatar stack */}
      <div className="flex shrink-0 -space-x-2" aria-hidden="true">
        {JOIN_EVENTS.map((member, i) => (
          <span
            key={member.initials}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-extrabold ring-2 ring-plum-deep transition-transform duration-300 ${member.color} ${
              i === index ? 'z-10 scale-110' : 'opacity-80'
            }`}
          >
            {member.initials}
          </span>
        ))}
      </div>

      <div className="min-w-0 overflow-hidden">
        <p
          key={index}
          className="animate-join-pop flex items-center gap-1.5 truncate text-xs font-bold text-white"
        >
          <span className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
          <span className="truncate">
            <span className="text-lime">{event.name}</span> {event.action}
          </span>
          <span className="hidden shrink-0 rounded-md bg-white/12 px-1.5 py-0.5 text-[10px] font-semibold text-white/80 sm:inline">
            {event.badge}
          </span>
        </p>
      </div>

      <span className="hidden shrink-0 items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white/70 uppercase sm:inline-flex">
        <Sparkles className="h-2.5 w-2.5 text-lime" />
        Demo
      </span>
    </div>
  )
}
