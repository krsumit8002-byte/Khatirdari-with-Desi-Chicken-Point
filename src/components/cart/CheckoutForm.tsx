import { useRef, useState, type FormEvent } from 'react'
import type { CartItem } from '../../context/CartContext'
import { buildWhatsAppOrderMessage, createWhatsAppOrderUrl, validateCheckoutDetails, type CheckoutDetails, type CheckoutErrors } from '../../utils/checkout'

type CheckoutFormProps = {
  items: CartItem[]
  subtotal: number
  delivery: number
  total: number
}

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })

export default function CheckoutForm({ items, subtotal, delivery, total }: CheckoutFormProps) {
  const [details, setDetails] = useState<CheckoutDetails>({ name: '', mobile: '', address: '', instructions: '' })
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const submitLock = useRef(false)

  function updateField(field: keyof CheckoutDetails, value: string) {
    setDetails(current => ({ ...current, [field]: value }))
    setErrors(current => ({ ...current, [field]: undefined }))
    setStatus('')
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitLock.current || isSubmitted) return
    const validationErrors = validateCheckoutDetails(details)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setStatus('Please correct the highlighted details before continuing.')
      return
    }
    if (items.length === 0) {
      setStatus('Your cart is empty. Add items before continuing.')
      return
    }

    submitLock.current = true
    setIsOpening(true)
    const url = createWhatsAppOrderUrl(buildWhatsAppOrderMessage(items, details))
    setWhatsAppUrl(url)
    const whatsAppWindow = window.open(url, '_blank')

    if (whatsAppWindow) {
      whatsAppWindow.opener = null
      setIsSubmitted(true)
      setIsOpening(false)
      setStatus('WhatsApp opened with your order request. Review it and press Send there. Your order is not confirmed until the restaurant responds.')
    } else {
      setIsOpening(false)
      setStatus('Your browser blocked the pop-up. Use the Open WhatsApp button below to continue. Your order is not confirmed until the restaurant responds.')
    }
  }

  return <form className="checkout-form" onSubmit={submitOrder} noValidate>
    <h3 className="checkout-heading">Order summary</h3>
    <ul className="checkout-order-list">
      {items.map(item => <li key={item.id}>
        <span>{item.name} <b>× {item.quantity}</b></span>
        <strong>{currency.format(Math.round(item.price * 100) * item.quantity / 100)}</strong>
      </li>)}
    </ul>
    <div className="checkout-totals">
      <div><span>Subtotal</span><strong>{currency.format(subtotal)}</strong></div>
      <div><span>Delivery</span><strong>{delivery === 0 ? 'Free (₹0)' : currency.format(delivery)}</strong></div>
      <div className="checkout-total"><span>Grand total</span><strong>{currency.format(total)}</strong></div>
    </div>

    <h3 className="checkout-heading customer-heading">Delivery details</h3>
    <label className="checkout-field">
      <span>Customer name <b aria-hidden="true">*</b></span>
      <input autoComplete="name" value={details.name} onChange={event => updateField('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'checkout-name-error' : undefined} />
      {errors.name && <small id="checkout-name-error" className="field-error">{errors.name}</small>}
    </label>
    <label className="checkout-field">
      <span>Mobile number <b aria-hidden="true">*</b></span>
      <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder="10-digit Indian mobile" value={details.mobile} onChange={event => updateField('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))} aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'checkout-mobile-error' : 'checkout-mobile-hint'} />
      {errors.mobile ? <small id="checkout-mobile-error" className="field-error">{errors.mobile}</small> : <small id="checkout-mobile-hint" className="field-hint">Enter 10 digits, starting with 6–9.</small>}
    </label>
    <label className="checkout-field">
      <span>Delivery address <b aria-hidden="true">*</b></span>
      <textarea rows={3} autoComplete="street-address" value={details.address} onChange={event => updateField('address', event.target.value)} aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'checkout-address-error' : undefined} />
      {errors.address && <small id="checkout-address-error" className="field-error">{errors.address}</small>}
    </label>
    <label className="checkout-field">
      <span>Delivery instructions <small>(optional)</small></span>
      <textarea rows={2} value={details.instructions} onChange={event => updateField('instructions', event.target.value)} />
    </label>

    {status && <p className="checkout-status" role="status">{status}</p>}
    {whatsAppUrl && !isSubmitted && <a className="button button-olive checkout-fallback" href={whatsAppUrl} target="_blank" rel="noreferrer" onClick={() => { submitLock.current = true; setIsSubmitted(true); setStatus('WhatsApp opened. Review the order request and press Send there. Your order is not confirmed until the restaurant responds.') }}>Open WhatsApp</a>}
    <button className="button button-olive checkout-submit" type="submit" disabled={isSubmitted || isOpening || items.length === 0}>
      {isSubmitted ? 'WhatsApp Opened' : isOpening ? 'Opening WhatsApp…' : 'Continue to WhatsApp'}
    </button>
    <p className="checkout-disclaimer">This sends an order request through WhatsApp. The restaurant must respond to confirm it.</p>
  </form>
}
