import type { CartItem } from '../context/CartContext'
import { calculateOrderTotals } from '../config/delivery.ts'

export const BUSINESS_WHATSAPP_NUMBER = '918210124546'

export type CheckoutDetails = {
  name: string
  mobile: string
  address: string
  instructions: string
}

export type CheckoutErrors = Partial<Record<keyof CheckoutDetails, string>>

export function validateCheckoutDetails(details: CheckoutDetails): CheckoutErrors {
  const errors: CheckoutErrors = {}
  if (!details.name.trim()) errors.name = 'Enter your name.'
  if (!/^[6-9]\d{9}$/.test(details.mobile.trim())) errors.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (!details.address.trim()) errors.address = 'Enter your delivery address.'
  return errors
}

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })

export function buildWhatsAppOrderMessage(items: CartItem[], details: CheckoutDetails): string {
  if (items.length === 0) throw new Error('Cannot create an order message for an empty cart.')
  const subtotalPaise = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0)
  const { subtotal, delivery, total } = calculateOrderTotals(subtotalPaise / 100)
  const lines = items.map(item => `• ${item.name} × ${item.quantity} — ${currency.format(Math.round(item.price * 100) * item.quantity / 100)}`)

  return [
    'ORDER REQUEST — DESI CHICKEN POINT',
    '',
    'Items:',
    ...lines,
    '',
    `Subtotal: ${currency.format(subtotal)}`,
    `Delivery: ${delivery === 0 ? 'Free (₹0)' : currency.format(delivery)}`,
    `Grand total: ${currency.format(total)}`,
    '',
    'Customer details:',
    `Name: ${details.name.trim()}`,
    `Mobile: ${details.mobile.trim()}`,
    `Delivery address: ${details.address.trim()}`,
    ...(details.instructions.trim() ? [`Delivery instructions: ${details.instructions.trim()}`] : []),
    '',
    'Please confirm availability and the order. This is an order request, not a confirmed order.',
  ].join('\n')
}

export function createWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
