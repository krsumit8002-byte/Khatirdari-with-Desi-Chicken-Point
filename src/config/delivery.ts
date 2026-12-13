export type DeliveryPolicy =
  | { mode: 'free' }
  | { mode: 'fixed'; amount: number }
  | { mode: 'distance'; baseAmount: number; perKilometre: number }

// One central policy controls delivery charges across the application.
export const deliveryPolicy: DeliveryPolicy = { mode: 'free' }

export function getDeliveryCharge(distanceKm = 0): number {
  switch (deliveryPolicy.mode) {
    case 'free':
      return 0
    case 'fixed':
      return Math.max(0, deliveryPolicy.amount)
    case 'distance':
      return Math.max(0, deliveryPolicy.baseAmount + Math.max(0, distanceKm) * deliveryPolicy.perKilometre)
  }
}

export function calculateOrderTotals(subtotal: number, distanceKm = 0) {
  const safeSubtotal = Math.max(0, subtotal)
  const delivery = getDeliveryCharge(distanceKm)
  return { subtotal: safeSubtotal, delivery, total: safeSubtotal + delivery }
}
