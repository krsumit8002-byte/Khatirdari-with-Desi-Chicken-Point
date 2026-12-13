import test from 'node:test'
import assert from 'node:assert/strict'
import { buildWhatsAppOrderMessage, createWhatsAppOrderUrl, validateCheckoutDetails } from '../src/utils/checkout.ts'

const details = {
  name: 'Asha Sharma',
  mobile: '9876543210',
  address: 'Flat 12, Knowledge Park 2, Greater Noida',
  instructions: 'Call on arrival',
}

const items = [
  { id: 'sample-a', name: 'Sample Item A', description: '', price: 129.5, image: '', categoryId: '', quantity: 2 },
  { id: 'sample-b', name: 'Sample Item B', description: '', price: 200, image: '', categoryId: '', quantity: 1 },
]

test('empty cart cannot produce an order request', () => {
  assert.throws(() => buildWhatsAppOrderMessage([], details), /empty cart/i)
})

test('validates required name, Indian mobile, and address', () => {
  assert.deepEqual(validateCheckoutDetails(details), {})
  assert.equal(validateCheckoutDetails({ ...details, mobile: '1234567890' }).mobile, 'Enter a valid 10-digit Indian mobile number.')
  assert.equal(validateCheckoutDetails({ ...details, mobile: '987654321' }).mobile, 'Enter a valid 10-digit Indian mobile number.')
  assert.ok(validateCheckoutDetails({ ...details, address: '  ' }).address)
  assert.ok(validateCheckoutDetails({ ...details, name: '' }).name)
})

test('includes multiple products, quantities, free delivery, and correct total', () => {
  const message = buildWhatsAppOrderMessage(items, details)
  assert.match(message, /Sample Item A × 2 — ₹259\.00/)
  assert.match(message, /Sample Item B × 1 — ₹200\.00/)
  assert.match(message, /Subtotal: ₹459\.00/)
  assert.match(message, /Delivery: Free \(₹0\)/)
  assert.match(message, /Grand total: ₹459\.00/)
  assert.match(message, /Call on arrival/)
  assert.match(message, /not a confirmed order/i)
})

test('creates the WhatsApp order URL for the business number with encoded text', () => {
  const url = createWhatsAppOrderUrl(buildWhatsAppOrderMessage(items, details))
  assert.match(url, /^https:\/\/wa\.me\/918210124546\?text=/)
  assert.match(decodeURIComponent(url), /Asha Sharma/)
  assert.match(decodeURIComponent(url), /Flat 12, Knowledge Park 2/)
})
