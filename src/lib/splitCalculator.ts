export interface SplittableItem {
  name: string
  qty: number
  price: number
}

export interface SplittableMember {
  id: string
  name: string
  items: SplittableItem[]
}

export interface SplitConfig {
  /** Demo delivery fee in INR (clamped to >= 0, rounded to whole rupees) */
  deliveryFee: number
  /** Demo platform/packaging fee in INR (clamped to >= 0, rounded to whole rupees) */
  platformFee?: number
  /** Demo GST rate as a decimal (e.g. 0.05 for 5%) */
  gstRate: number
  /** Hypothetical solo delivery fee per member for savings estimate */
  individualDeliveryFee?: number
}

export interface MemberSplitResult<T extends SplittableMember = SplittableMember> {
  member: T
  itemCount: number
  foodSubtotal: number
  allocatedGst: number
  allocatedFee: number
  finalAmount: number
  sharePercent: number
  /** True if this member received an extra ₹1 from uneven fee division */
  hasFeeRoundingAdjustment: boolean
}

export interface SquadSplitResult<T extends SplittableMember = SplittableMember> {
  memberCount: number
  members: MemberSplitResult<T>[]
  totalFoodSubtotal: number
  rawGst: number
  totalGst: number
  deliveryFee: number
  platformFee: number
  totalFee: number
  baseFeePerMember: number
  feeRemainder: number
  hasUnevenFeeSplit: boolean
  grandTotal: number
  sumOfMemberPayments: number
  sumOfMemberGst: number
  sumOfMemberFees: number
  /** Always 0 when reconciled cleanly */
  discrepancy: number
  estimatedDeliverySavings: number
}

/** Ensures any numeric input is finite and non-negative. */
function sanitizeNonNegative(value: number | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0
  }
  return value
}

/**
 * Allocates an integer `totalAmount` across items proportionally to `weights`
 * using the largest-remainder method (Hamilton method).
 * Guarantees: sum(result) === totalAmount (when sum(weights) > 0).
 */
export function allocateProportionally(totalAmount: number, weights: number[]): number[] {
  const safeTotal = Math.round(sanitizeNonNegative(totalAmount))
  const safeWeights = weights.map((w) => sanitizeNonNegative(w))
  const weightSum = safeWeights.reduce((sum, w) => sum + w, 0)

  if (safeWeights.length === 0) return []
  if (safeTotal === 0 || weightSum === 0) {
    return safeWeights.map(() => 0)
  }

  const exactShares = safeWeights.map((weight) => (safeTotal * weight) / weightSum)
  const floors = exactShares.map((share) => Math.floor(share))
  const allocatedSum = floors.reduce((sum, val) => sum + val, 0)
  let remainder = safeTotal - allocatedSum

  const ranked = exactShares
    .map((share, index) => ({
      index,
      remainder: share - Math.floor(share),
      weight: safeWeights[index],
    }))
    .sort((a, b) => {
      // Primary: largest fractional remainder (with tiny float epsilon)
      if (Math.abs(b.remainder - a.remainder) > 1e-9) {
        return b.remainder - a.remainder
      }
      // Secondary deterministic tie-breaker: higher subtotal, then original index
      if (b.weight !== a.weight) {
        return b.weight - a.weight
      }
      return a.index - b.index
    })

  const result = [...floors]
  for (let i = 0; i < ranked.length && remainder > 0; i += 1) {
    result[ranked[i].index] += 1
    remainder -= 1
  }

  return result
}

/**
 * Divides an integer fee equally across `memberCount` members.
 * Any remainder rupees are distributed deterministically (+₹1 to the first
 * `remainder` members in squad order) so sum(fees) === totalFee always.
 */
export function allocateFeeEqually(
  totalFee: number,
  memberCount: number,
): {
  allocations: number[]
  baseFee: number
  remainder: number
} {
  const safeFee = Math.round(sanitizeNonNegative(totalFee))
  const count = Math.max(0, Math.floor(sanitizeNonNegative(memberCount)))

  if (count === 0) {
    return { allocations: [], baseFee: 0, remainder: 0 }
  }
  if (safeFee === 0) {
    return { allocations: Array.from({ length: count }, () => 0), baseFee: 0, remainder: 0 }
  }

  const baseFee = Math.floor(safeFee / count)
  const remainder = safeFee - baseFee * count
  const allocations = Array.from({ length: count }, (_, index) =>
    index < remainder ? baseFee + 1 : baseFee,
  )

  return { allocations, baseFee, remainder }
}

/**
 * Computes a member's sanitized food subtotal from their items and quantities.
 */
export function calculateMemberFoodSubtotal(items: SplittableItem[]): {
  subtotal: number
  itemCount: number
} {
  let rawSubtotal = 0
  let itemCount = 0

  for (const item of items) {
    const qty = Math.floor(sanitizeNonNegative(item.qty))
    const price = sanitizeNonNegative(item.price)
    if (qty > 0 && price >= 0) {
      rawSubtotal += qty * price
      itemCount += qty
    }
  }

  return {
    subtotal: Math.round(rawSubtotal),
    itemCount,
  }
}

/**
 * Master reusable Squad Cart payment-splitting engine.
 *
 * Rules:
 * 1. Member food subtotal = sum(sanitized qty × price), rounded to whole rupees.
 * 2. Combined GST = Math.round(combinedFoodSubtotal × gstRate).
 * 3. Allocate rounded GST proportionally to food subtotals via largest-remainder.
 * 4. Divide delivery + platform fee equally across squad members (₹0 if cart has no food),
 *    distributing any remainder rupees fairly in deterministic order.
 * 5. Member final payment = foodSubtotal + allocatedGst + allocatedFee.
 * 6. Guarantees sum(member final payments) === squad grand total with 0 discrepancy.
 */
export function calculateSquadSplit<T extends SplittableMember>(
  members: T[],
  config: SplitConfig,
): SquadSplitResult<T> {
  const safeGstRate = sanitizeNonNegative(config.gstRate)
  const safeDeliveryFee = Math.round(sanitizeNonNegative(config.deliveryFee))
  const safePlatformFee = Math.round(sanitizeNonNegative(config.platformFee ?? 0))
  const safeSoloDelivery = Math.round(
    sanitizeNonNegative(config.individualDeliveryFee ?? safeDeliveryFee),
  )

  if (members.length === 0) {
    return {
      memberCount: 0,
      members: [],
      totalFoodSubtotal: 0,
      rawGst: 0,
      totalGst: 0,
      deliveryFee: safeDeliveryFee,
      platformFee: safePlatformFee,
      totalFee: 0,
      baseFeePerMember: 0,
      feeRemainder: 0,
      hasUnevenFeeSplit: false,
      grandTotal: 0,
      sumOfMemberPayments: 0,
      sumOfMemberGst: 0,
      sumOfMemberFees: 0,
      discrepancy: 0,
      estimatedDeliverySavings: 0,
    }
  }

  const subtotals = members.map((member) => calculateMemberFoodSubtotal(member.items))
  const totalFoodSubtotal = subtotals.reduce((sum, entry) => sum + entry.subtotal, 0)

  // Step 2: GST on combined squad food subtotal, rounded to nearest rupee
  const rawGst = totalFoodSubtotal * safeGstRate
  const totalGst = totalFoodSubtotal > 0 ? Math.round(rawGst) : 0

  // Step 3: Proportional GST allocation via largest-remainder rounding
  const gstAllocations = allocateProportionally(
    totalGst,
    subtotals.map((entry) => entry.subtotal),
  )

  // Step 4: Equal delivery + platform fee split (0 if the whole cart is empty / ₹0 food)
  const effectiveDeliveryFee = totalFoodSubtotal > 0 ? safeDeliveryFee : 0
  const effectivePlatformFee = totalFoodSubtotal > 0 ? safePlatformFee : 0
  const effectiveTotalFee = effectiveDeliveryFee + effectivePlatformFee

  const {
    allocations: feeAllocations,
    baseFee: baseFeePerMember,
    remainder: feeRemainder,
  } = allocateFeeEqually(effectiveTotalFee, members.length)

  // Step 5: Exact final payment per member = food + allocated GST + allocated fee
  const grandTotal = totalFoodSubtotal + totalGst + effectiveTotalFee

  const memberResults: MemberSplitResult<T>[] = members.map((member, index) => {
    const foodSubtotal = subtotals[index].subtotal
    const itemCount = subtotals[index].itemCount
    const allocatedGst = gstAllocations[index] ?? 0
    const allocatedFee = feeAllocations[index] ?? 0
    const finalAmount = foodSubtotal + allocatedGst + allocatedFee

    return {
      member,
      itemCount,
      foodSubtotal,
      allocatedGst,
      allocatedFee,
      finalAmount,
      sharePercent: grandTotal > 0 ? Math.round((finalAmount / grandTotal) * 100) : 0,
      hasFeeRoundingAdjustment: feeRemainder > 0 && index < feeRemainder,
    }
  })

  const sumOfMemberGst = memberResults.reduce((sum, row) => sum + row.allocatedGst, 0)
  const sumOfMemberFees = memberResults.reduce((sum, row) => sum + row.allocatedFee, 0)
  const sumOfMemberPayments = memberResults.reduce((sum, row) => sum + row.finalAmount, 0)
  const discrepancy = grandTotal - sumOfMemberPayments

  // Demo savings compare hypothetical solo delivery fees vs 1 squad delivery fee
  const membersWithFood = memberResults.filter((row) => row.foodSubtotal > 0).length
  const estimatedDeliverySavings =
    membersWithFood > 1
      ? Math.max(0, membersWithFood * safeSoloDelivery - effectiveDeliveryFee)
      : 0

  return {
    memberCount: members.length,
    members: memberResults,
    totalFoodSubtotal,
    rawGst,
    totalGst,
    deliveryFee: effectiveDeliveryFee,
    platformFee: effectivePlatformFee,
    totalFee: effectiveTotalFee,
    baseFeePerMember,
    feeRemainder,
    hasUnevenFeeSplit: feeRemainder > 0,
    grandTotal,
    sumOfMemberPayments,
    sumOfMemberGst,
    sumOfMemberFees,
    discrepancy,
    estimatedDeliverySavings,
  }
}
