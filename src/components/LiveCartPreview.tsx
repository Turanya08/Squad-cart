import { useMemo, useState, type KeyboardEvent } from 'react'
import {
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Link2,
  MapPin,
  Minus,
  Plus,
  ReceiptIndianRupee,
  RotateCcw,
  Share2,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react'
import { DEMO_CART, DEMO_MEMBERS, type DemoMember } from '../data/demoSquad'
import { copyTextSafely, formatINR } from '../lib/format'
import { calculateSquadSplit } from '../lib/splitCalculator'
import type { DemoTab } from './Navbar'

interface LiveCartPreviewProps {
  activeTab: DemoTab
  onTabChange: (tab: DemoTab) => void
  pulseKey: number
}

const ACCENT_STYLES: Record<DemoMember['accent'], string> = {
  orange: 'bg-orange text-white',
  purple: 'bg-purple text-white',
  lime: 'bg-lime text-plum',
  cream: 'bg-cream text-plum ring-1 ring-plum/12',
}

function cloneDemoMembers(): DemoMember[] {
  return DEMO_MEMBERS.map((member) => ({
    ...member,
    items: member.items.map((item) => ({ ...item })),
  }))
}

export function LiveCartPreview({ activeTab, onTabChange, pulseKey }: LiveCartPreviewProps) {
  const [members, setMembers] = useState<DemoMember[]>(() => cloneDemoMembers())
  const [activeIds, setActiveIds] = useState<string[]>(() => DEMO_MEMBERS.map((m) => m.id))
  const [deliveryFee, setDeliveryFee] = useState<number>(DEMO_CART.deliveryFee)
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null)
  const [copyFeedback, setCopyFeedback] = useState<'none' | 'code' | 'summary' | 'failed'>('none')

  const activeMembers = useMemo(
    () => members.filter((member) => activeIds.includes(member.id)),
    [members, activeIds],
  )

  const split = useMemo(
    () =>
      calculateSquadSplit(activeMembers, {
        deliveryFee,
        platformFee: DEMO_CART.platformFee,
        gstRate: DEMO_CART.gstRate,
        individualDeliveryFee: DEMO_CART.individualDeliveryFee,
      }),
    [activeMembers, deliveryFee],
  )

  const memberResultMap = useMemo(() => {
    const map = new Map<string, (typeof split.members)[number]>()
    for (const row of split.members) {
      map.set(row.member.id, row)
    }
    return map
  }, [split.members])

  const isModified = useMemo(() => {
    if (activeIds.length !== DEMO_MEMBERS.length) return true
    if (deliveryFee !== DEMO_CART.deliveryFee) return true
    return members.some((member, memberIdx) =>
      member.items.some((item, itemIdx) => item.qty !== DEMO_MEMBERS[memberIdx].items[itemIdx].qty),
    )
  }, [activeIds, deliveryFee, members])

  const toggleMember = (id: string) => {
    setActiveIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const updateItemQty = (memberId: string, itemIndex: number, delta: number) => {
    setMembers((current) =>
      current.map((member) => {
        if (member.id !== memberId) return member
        return {
          ...member,
          items: member.items.map((item, idx) => {
            if (idx !== itemIndex) return item
            const nextQty = Math.min(9, Math.max(0, item.qty + delta))
            return { ...item, qty: nextQty }
          }),
        }
      }),
    )
  }

  const adjustDeliveryFee = (delta: number) => {
    setDeliveryFee((current) => Math.max(0, Math.min(150, current + delta)))
  }

  const resetDemo = () => {
    setMembers(cloneDemoMembers())
    setActiveIds(DEMO_MEMBERS.map((m) => m.id))
    setDeliveryFee(DEMO_CART.deliveryFee)
    setExpandedMemberId(null)
  }

  const triggerFeedback = (kind: 'code' | 'summary' | 'failed') => {
    setCopyFeedback(kind)
    window.setTimeout(() => setCopyFeedback('none'), 2400)
  }

  const handleCopyInvite = async () => {
    const ok = await copyTextSafely(DEMO_CART.inviteUrl)
    triggerFeedback(ok ? 'code' : 'failed')
  }

  const handleCopySummary = async () => {
    const lines = [
      `Squad Cart Demo — Sample Calculation (Not a Real Payment)`,
      `${DEMO_CART.title} · ${DEMO_CART.restaurant} (Sample)`,
      `Drop-off: ${DEMO_CART.dropOff}`,
      `---`,
      ...(split.members.length > 0
        ? split.members.map(
            (row) =>
              `${row.member.name} (${row.member.room}): ${formatINR(row.finalAmount)} [Food ${formatINR(row.foodSubtotal)} + GST ${formatINR(row.allocatedGst)} + Fee ${formatINR(row.allocatedFee)}]`,
          )
        : ['No members currently in cart.']),
      `---`,
      `Food Subtotal: ${formatINR(split.totalFoodSubtotal)}`,
      `Total GST (${Math.round(DEMO_CART.gstRate * 100)}% demo): ${formatINR(split.totalGst)}`,
      `Total Fee (Delivery + Platform): ${formatINR(split.totalFee)}`,
      `Grand Total: ${formatINR(split.grandTotal)}`,
      `Note: GST is calculated on the combined squad food subtotal and proportionally allocated to members.`,
    ]
    const ok = await copyTextSafely(lines.join('\n'))
    triggerFeedback(ok ? 'summary' : 'failed')
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      onTabChange(activeTab === 'cart' ? 'split' : 'cart')
    }
  }

  const gstPercentLabel = `${Math.round(DEMO_CART.gstRate * 100)}%`

  return (
    <div id="preview-cart" className="relative scroll-mt-24">
      <div
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.4rem] bg-gradient-to-tr from-purple/40 via-orange/25 to-lime/25 blur-2xl sm:-inset-4"
        aria-hidden="true"
      />

      <div
        key={pulseKey}
        className={`sticker-pop overflow-hidden rounded-[2rem] border-2 border-plum bg-white text-plum ${
          pulseKey > 0 ? 'animate-highlight-ring' : ''
        }`}
      >
        {/* Card header */}
        <div className="border-b border-plum/10 bg-cream-light px-4 pt-4 pb-4 sm:px-6 sm:pt-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-soft px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-purple uppercase">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  Demo Data
                </span>
                <span className="inline-flex items-center rounded-full border border-plum/12 bg-white px-2 py-0.5 text-[11px] font-semibold text-plum/65">
                  Demo GST {gstPercentLabel}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg leading-snug font-extrabold text-plum sm:text-xl">
                {DEMO_CART.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-plum/60">
                {DEMO_CART.restaurant} <span className="text-plum/35">·</span>{' '}
                {DEMO_CART.restaurantTag}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl bg-plum px-3.5 py-2 text-right text-white shadow-[0_8px_20px_-10px_rgba(28,20,43,0.45)]">
              <p className="text-[10px] font-semibold tracking-wider text-white/60 uppercase">
                Grand Total
              </p>
              <p className="tabular-nums font-display text-lg leading-tight font-extrabold text-lime sm:text-xl">
                {formatINR(split.grandTotal)}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-plum/10 bg-white px-3.5 py-2.5 text-xs shadow-[0_2px_8px_-4px_rgba(28,20,43,0.08)]">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-plum/80">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-orange" />
              <span className="truncate">{DEMO_CART.dropOff}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-purple-soft/80 px-2 py-0.5 font-bold text-purple">
              <Users className="h-3.5 w-3.5" />
              {split.memberCount} of {DEMO_MEMBERS.length}
            </span>
          </div>

          {/* Interactive view switcher */}
          <div
            role="tablist"
            aria-label="Demo cart preview views"
            className="mt-3.5 grid grid-cols-2 gap-1 rounded-2xl bg-plum/6 p-1"
          >
            <button
              type="button"
              role="tab"
              id="tab-cart"
              aria-selected={activeTab === 'cart'}
              aria-controls="panel-cart"
              onClick={() => onTabChange('cart')}
              onKeyDown={handleTabKeyDown}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[11px] font-extrabold transition-all sm:px-3 sm:text-xs ${
                activeTab === 'cart'
                  ? 'bg-white text-plum shadow-[0_4px_12px_-4px_rgba(28,20,43,0.18)]'
                  : 'text-plum/60 hover:text-plum'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-orange" />
              Cart Items
            </button>
            <button
              type="button"
              role="tab"
              id="tab-split"
              aria-selected={activeTab === 'split'}
              aria-controls="panel-split"
              onClick={() => onTabChange('split')}
              onKeyDown={handleTabKeyDown}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[11px] font-extrabold transition-all sm:px-3 sm:text-xs ${
                activeTab === 'split'
                  ? 'bg-plum text-lime shadow-[0_4px_14px_-4px_rgba(28,20,43,0.35)]'
                  : 'text-plum/60 hover:text-plum'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Split Breakdown
            </button>
          </div>
        </div>

        {/* Panel content */}
        {activeTab === 'cart' ? (
          <div
            id="panel-cart"
            role="tabpanel"
            aria-labelledby="tab-cart"
            className="animate-panel-in px-4 pt-4 pb-3 sm:px-6"
          >
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-wider text-plum/55 uppercase">
                Toggle members or edit item qty
              </p>
              <div className="flex items-center gap-2">
                {isModified && (
                  <button
                    type="button"
                    onClick={resetDemo}
                    className="inline-flex items-center gap-1 rounded-full bg-plum/8 px-2.5 py-0.5 text-[11px] font-bold text-plum/80 transition-colors hover:bg-plum/14 hover:text-plum"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset demo
                  </button>
                )}
                <p className="tabular-nums text-[11px] font-bold text-orange">
                  {split.totalFee === 0
                    ? 'Fee: ₹0'
                    : split.hasUnevenFeeSplit
                      ? `Fee: ${formatINR(split.baseFeePerMember)}–${formatINR(split.baseFeePerMember + 1)}`
                      : `Fee: ${formatINR(split.baseFeePerMember)}/ea`}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {members.map((member) => {
                const isSelected = activeIds.includes(member.id)
                const row = memberResultMap.get(member.id)
                const isExpanded = expandedMemberId === member.id && isSelected
                const activeItems = member.items.filter((item) => item.qty > 0)
                const itemSummary =
                  activeItems.length > 0
                    ? activeItems
                        .map((item) => (item.qty > 1 ? `${item.qty}× ${item.name}` : item.name))
                        .join(' · ')
                    : 'No items selected (₹0 food)'

                return (
                  <div
                    key={member.id}
                    className={`overflow-hidden rounded-2xl border transition-all ${
                      isSelected
                        ? 'border-plum/12 bg-white shadow-[0_6px_18px_-12px_rgba(28,20,43,0.18)]'
                        : 'border-dashed border-plum/20 bg-plum/[0.025] opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-3.5 sm:py-3">
                      <button
                        type="button"
                        onClick={() => toggleMember(member.id)}
                        aria-pressed={isSelected}
                        className="group flex min-w-0 flex-1 items-center gap-2.5 text-left sm:gap-3"
                        title={
                          isSelected
                            ? `Remove ${member.name} from demo cart`
                            : `Add ${member.name} back to demo cart`
                        }
                      >
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-transform group-hover:scale-105 sm:h-10 sm:w-10 ${ACCENT_STYLES[member.accent]}`}
                        >
                          {member.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-display text-sm font-bold text-plum">
                              {member.name}
                            </span>
                            <span className="rounded-md bg-plum/6 px-1.5 py-0.5 text-[10px] font-bold text-plum/60">
                              {member.room}
                            </span>
                            {member.isHost && (
                              <span className="rounded-md bg-orange-soft px-1.5 py-0.5 text-[10px] font-bold text-orange">
                                Host
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs font-medium text-plum/55">
                            {itemSummary}
                          </p>
                        </div>
                      </button>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {isSelected && row ? (
                          <>
                            <div className="text-right">
                              <p className="tabular-nums font-display text-sm font-extrabold text-plum">
                                {formatINR(row.finalAmount)}
                              </p>
                              <p className="tabular-nums text-[10px] font-semibold text-plum/45">
                                {formatINR(row.foodSubtotal)} + {formatINR(row.allocatedGst)} GST +{' '}
                                {formatINR(row.allocatedFee)} fee
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedMemberId((prev) =>
                                  prev === member.id ? null : member.id,
                                )
                              }
                              aria-expanded={isExpanded}
                              aria-label={`Edit ${member.name}'s item quantities`}
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-plum/10 text-plum/70 transition-all hover:border-orange/40 hover:bg-orange-soft hover:text-orange ${
                                isExpanded ? 'bg-orange-soft text-orange' : 'bg-plum/[0.03]'
                              }`}
                            >
                              <ChevronDown
                                className={`h-4 w-4 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleMember(member.id)}
                            className="inline-flex rounded-full bg-plum/8 px-2.5 py-1 text-[10px] font-bold text-plum/75 transition-colors hover:bg-purple-soft hover:text-purple"
                          >
                            + Add back
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Inline quantity adjuster */}
                    {isExpanded && (
                      <div className="animate-panel-in border-t border-plum/8 bg-cream-light/70 px-3.5 py-2.5 space-y-2">
                        {member.items.map((item, idx) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-plum">{item.name}</p>
                              <p className="tabular-nums text-[10px] font-medium text-plum/50">
                                {formatINR(item.price)} each
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-plum/12 bg-white px-1 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateItemQty(member.id, idx, -1)}
                                disabled={item.qty === 0}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/8 disabled:opacity-30"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="tabular-nums min-w-4 text-center text-xs font-extrabold text-plum">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateItemQty(member.id, idx, 1)}
                                disabled={item.qty >= 9}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-plum transition-colors hover:bg-orange-soft hover:text-orange disabled:opacity-30"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {split.memberCount === 0 && (
              <div className="mt-3 rounded-2xl border border-dashed border-plum/20 bg-cream-light p-4 text-center">
                <p className="font-display text-sm font-extrabold text-plum">
                  Your demo cart is empty
                </p>
                <p className="mt-1 text-xs font-medium text-plum/60">
                  GST and delivery fees safely reset to ₹0 when no members are in the cart.
                </p>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 text-xs font-extrabold text-lime transition-colors hover:bg-plum-deep"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restore demo squad
                </button>
              </div>
            )}
          </div>
        ) : (
          <div
            id="panel-split"
            role="tabpanel"
            aria-labelledby="tab-split"
            className="animate-panel-in px-4 pt-4 pb-3 sm:px-6"
          >
            {/* Header + Reset / Copy controls */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-bold tracking-wider text-plum/55 uppercase">
                  Payment Breakdown
                </p>
                {split.discrepancy === 0 && split.memberCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime-soft px-2 py-0.5 text-[10px] font-extrabold text-plum">
                    <CheckCircle2 className="h-3 w-3 text-purple" />
                    Exact match
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {isModified && (
                  <button
                    type="button"
                    onClick={resetDemo}
                    className="inline-flex items-center gap-1 rounded-full bg-plum/8 px-2.5 py-1 text-[11px] font-bold text-plum/80 transition-colors hover:bg-plum/14"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    copyFeedback === 'summary'
                      ? 'bg-lime text-plum'
                      : 'bg-purple-soft text-purple hover:bg-purple hover:text-white'
                  }`}
                >
                  {copyFeedback === 'summary' ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3 w-3" />
                      Copy summary
                    </>
                  )}
                </button>
              </div>
            </div>

            {split.memberCount === 0 ? (
              <div className="rounded-2xl border border-dashed border-plum/20 bg-cream-light p-6 text-center">
                <p className="font-display text-base font-extrabold text-plum">
                  No active members to split
                </p>
                <p className="mt-1 text-xs font-medium text-plum/60">
                  Add friends back from Cart Items or restore the default 4-person demo order.
                </p>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 text-xs font-extrabold text-lime transition-colors hover:bg-plum-deep"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restore demo squad
                </button>
              </div>
            ) : (
              <>
                {/* Visual share bar */}
                {split.grandTotal > 0 && (
                  <div
                    className="mb-3 flex h-3 w-full overflow-hidden rounded-full bg-plum/6"
                    aria-label="Visual proportion of each member's payment share"
                  >
                    {split.members.map((row) =>
                      row.finalAmount > 0 ? (
                        <div
                          key={row.member.id}
                          style={{ width: `${Math.max(row.sharePercent, 6)}%` }}
                          className={`${row.member.barClass} transition-all duration-300 first:rounded-l-full last:rounded-r-full`}
                          title={`${row.member.name}: ${row.sharePercent}% (${formatINR(row.finalAmount)})`}
                        />
                      ) : null,
                    )}
                  </div>
                )}

                {/* Member breakdown table/cards */}
                <div className="overflow-hidden rounded-2xl border border-plum/10">
                  <div className="hidden grid-cols-12 items-center bg-plum/[0.04] px-3.5 py-2 text-[10px] font-extrabold tracking-wider text-plum/55 uppercase sm:grid">
                    <span className="col-span-4">Member</span>
                    <span className="col-span-2 text-right">Food</span>
                    <span className="col-span-2 text-right">GST ({gstPercentLabel})</span>
                    <span className="col-span-2 text-right">Fee</span>
                    <span className="col-span-2 text-right">Payable</span>
                  </div>

                  <div className="divide-y divide-plum/8 bg-white">
                    {split.members.map((row) => (
                      <div key={row.member.id} className="px-3.5 py-2.5 sm:py-3">
                        {/* Desktop/tablet aligned ledger row */}
                        <div className="hidden grid-cols-12 items-center gap-2 sm:grid">
                          <div className="col-span-4 flex min-w-0 items-center gap-2.5">
                            <span
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold ${ACCENT_STYLES[row.member.accent]}`}
                            >
                              {row.member.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-sm font-bold text-plum">
                                {row.member.name}
                              </p>
                              <p className="text-[10px] font-semibold text-plum/45">
                                {row.member.room}
                                {row.hasFeeRoundingAdjustment ? ' · +₹1 fee rem.' : ''}
                              </p>
                            </div>
                          </div>
                          <span className="tabular-nums col-span-2 text-right text-xs font-bold text-plum/80">
                            {formatINR(row.foodSubtotal)}
                          </span>
                          <span className="tabular-nums col-span-2 text-right text-xs font-bold text-purple">
                            {formatINR(row.allocatedGst)}
                          </span>
                          <span className="tabular-nums col-span-2 text-right text-xs font-bold text-orange">
                            {formatINR(row.allocatedFee)}
                          </span>
                          <span className="tabular-nums col-span-2 text-right font-display text-sm font-extrabold text-plum">
                            {formatINR(row.finalAmount)}
                          </span>
                        </div>

                        {/* Mobile compact card layout */}
                        <div className="sm:hidden">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold ${ACCENT_STYLES[row.member.accent]}`}
                              >
                                {row.member.initials}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-bold text-plum">
                                  {row.member.name}
                                </p>
                                <p className="text-[10px] font-semibold text-plum/45">
                                  {row.member.room}
                                  {row.hasFeeRoundingAdjustment ? ' · +₹1 fee rem.' : ''}
                                </p>
                              </div>
                            </div>
                            <span className="tabular-nums font-display text-sm font-extrabold text-plum">
                              {formatINR(row.finalAmount)}
                            </span>
                          </div>
                          <div className="tabular-nums mt-2 grid grid-cols-3 gap-1.5 rounded-xl bg-cream-light px-2.5 py-1.5 text-[11px]">
                            <div>
                              <span className="block text-[9px] font-bold text-plum/45 uppercase">
                                Food
                              </span>
                              <span className="font-bold text-plum">{formatINR(row.foodSubtotal)}</span>
                            </div>
                            <div className="text-center">
                              <span className="block text-[9px] font-bold text-plum/45 uppercase">
                                GST
                              </span>
                              <span className="font-bold text-purple">
                                {formatINR(row.allocatedGst)}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="block text-[9px] font-bold text-plum/45 uppercase">
                                Fee
                              </span>
                              <span className="font-bold text-orange">
                                {formatINR(row.allocatedFee)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live delivery fee test control */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-plum/10 bg-cream-light px-3.5 py-2">
                  <div className="text-[11px] font-semibold text-plum/70">
                    Test delivery fee{' '}
                    <span className="text-plum/45">
                      (+ {formatINR(DEMO_CART.platformFee)} platform fee)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustDeliveryFee(-5)}
                      disabled={deliveryFee === 0}
                      aria-label="Decrease demo delivery fee"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-plum/15 bg-white text-plum transition-colors hover:bg-plum/8 disabled:opacity-30"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="tabular-nums min-w-10 text-center text-xs font-extrabold text-plum">
                      {formatINR(deliveryFee)}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustDeliveryFee(5)}
                      disabled={deliveryFee >= 150}
                      aria-label="Increase demo delivery fee"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-plum/15 bg-white text-plum transition-colors hover:bg-orange-soft hover:text-orange disabled:opacity-30"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryFee(deliveryFee === 42 ? 40 : 42)}
                      className={`ml-1 rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                        deliveryFee === 42
                          ? 'bg-orange text-white'
                          : 'bg-plum/8 text-plum/75 hover:bg-plum/14'
                      }`}
                    >
                      {deliveryFee === 42 ? '₹50 total ✓' : 'Try ₹50 fee'}
                    </button>
                  </div>
                </div>

                {/* Squad Summary grid */}
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-2xl border border-plum/10 bg-white px-3 py-2">
                    <p className="text-[10px] font-bold text-plum/50 uppercase">Squad Food</p>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-plum">
                      {formatINR(split.totalFoodSubtotal)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-purple/20 bg-purple-soft/60 px-3 py-2">
                    <p className="text-[10px] font-bold text-purple uppercase">
                      Total GST ({gstPercentLabel})
                    </p>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-purple">
                      {formatINR(split.totalGst)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-orange/25 bg-orange-soft/75 px-3 py-2">
                    <p className="text-[10px] font-bold text-orange uppercase">Total Fee</p>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-orange">
                      {formatINR(split.totalFee)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-plum px-3 py-2 text-white">
                    <p className="text-[10px] font-bold text-white/60 uppercase">Final Squad</p>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-lime">
                      {formatINR(split.grandTotal)}
                    </p>
                  </div>
                </div>

                {/* Required GST explanatory note */}
                <p className="mt-3 rounded-xl border border-plum/10 bg-cream-light/65 px-3 py-2 text-[11px] leading-relaxed font-medium text-plum/68">
                  GST is calculated on the combined squad food subtotal and proportionally allocated
                  to members. Minor rounding differences are reconciled automatically.
                  {split.hasUnevenFeeSplit &&
                    ` Uneven fee remainder (+₹${split.feeRemainder}) is distributed fairly in whole rupees.`}
                </p>
              </>
            )}
          </div>
        )}

        {/* Savings & invite preview bar */}
        <div className="border-t border-plum/10 bg-plum px-4 py-4 text-white sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
                <ReceiptIndianRupee className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-white/65">
                  Est. demo delivery savings
                </p>
                <p className="tabular-nums font-display text-sm leading-snug font-extrabold text-lime">
                  {formatINR(split.estimatedDeliverySavings)}{' '}
                  <span className="font-semibold text-white/75">
                    {split.memberCount > 1 && split.totalFoodSubtotal > 0
                      ? `(${split.members.filter((r) => r.foodSubtotal > 0).length}×₹${DEMO_CART.individualDeliveryFee} vs. 1×₹${split.deliveryFee})`
                      : '(add 2+ orders to compare)'}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyInvite}
              title="Copy sample demo invite URL (not a live link)"
              className={`inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-bold transition-all sm:w-auto sm:py-2 ${
                copyFeedback === 'code'
                  ? 'bg-lime text-plum'
                  : copyFeedback === 'failed'
                    ? 'bg-orange text-white'
                    : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {copyFeedback === 'code' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Demo link copied
                </>
              ) : copyFeedback === 'failed' ? (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy blocked
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  {DEMO_CART.inviteCode}
                  <Copy className="h-3 w-3 opacity-75" />
                </>
              )}
            </button>
          </div>
          <p className="mt-2.5 text-[11px] leading-snug font-medium text-white/50">
            Demo GST &amp; payment calculations only — no real UPI payments, live Swiggy
            integration, or live delivery tracking.
          </p>
        </div>
      </div>
    </div>
  )
}
