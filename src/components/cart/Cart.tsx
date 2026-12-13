import { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'
import CheckoutForm from './CheckoutForm'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })

export default function Cart() {
  const { items, itemCount, subtotal, delivery, total, increaseQuantity, decreaseQuantity, removeItem } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return <>
    <button className="cart-button" type="button" aria-label={`Open shopping cart, ${itemCount} items`} aria-expanded={isOpen} onClick={() => setIsOpen(true)}>
      🛒 Cart ({itemCount})
    </button>
    {isOpen && <div className="cart-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setIsOpen(false) }}>
      <section className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="cart-drawer-header">
          <div><h2 id="cart-title">Your Cart</h2><span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span></div>
          <button className="cart-close" type="button" aria-label="Close cart" onClick={() => setIsOpen(false)}>×</button>
        </header>

        {items.length === 0 ? <div className="cart-empty" role="status">
          <span className="cart-empty-icon" aria-hidden="true">🍽</span>
          <h3>Your cart is waiting</h3>
          <p>Add a verified menu item to see your order summary and continue to checkout.</p>
          <button type="button" className="button button-olive" onClick={() => setIsOpen(false)}>Back to menu</button>
        </div> : <>
          <div className="cart-items">
            {items.map(item => <article className="cart-line" key={item.id}>
              <div className="cart-line-info">
                <h3>{item.name}</h3>
                <span>{currency.format(item.price)} each</span>
                <strong>{currency.format(item.price * item.quantity)}</strong>
              </div>
              <div className="cart-line-actions">
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity <= 1} onClick={() => decreaseQuantity(item.id)}>−</button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button type="button" aria-label={`Increase ${item.name} quantity`} disabled={item.quantity >= 99} onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                <button className="remove-item" type="button" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </article>)}
          </div>
          <CheckoutForm items={items} subtotal={subtotal} delivery={delivery} total={total} />
        </>}
      </section>
    </div>}
  </>
}
