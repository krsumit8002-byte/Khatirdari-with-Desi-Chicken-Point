import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { MenuProduct } from '../data/menu'
import { calculateOrderTotals } from '../config/delivery'

export type CartItem = Pick<MenuProduct, 'id' | 'name' | 'description' | 'price' | 'image' | 'categoryId'> & {
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  subtotal: number
  delivery: number
  total: number
  addItem: (product: MenuProduct) => void
  increaseQuantity: (productId: string) => void
  decreaseQuantity: (productId: string) => void
  removeItem: (productId: string) => void
}

const STORAGE_KEY = 'desi-chicken-point-cart-v1'
const MAX_QUANTITY = 99
const CartContext = createContext<CartContextValue | null>(null)

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<CartItem>
  return typeof item.id === 'string' && item.id.length > 0
    && typeof item.name === 'string' && typeof item.description === 'string'
    && typeof item.image === 'string' && typeof item.categoryId === 'string'
    && typeof item.price === 'number' && Number.isFinite(item.price) && item.price >= 0
    && typeof item.quantity === 'number' && Number.isInteger(item.quantity)
    && item.quantity >= 1 && item.quantity <= MAX_QUANTITY
}

function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isCartItem)
  } catch {
    return []
  }
}

function toPaise(amount: number) {
  return Math.round(amount * 100)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Cart remains usable for the current session if browser storage is unavailable.
    }
  }, [items])

  const totals = useMemo(() => {
    const itemCount = items.reduce((count, item) => count + item.quantity, 0)
    const subtotalPaise = items.reduce((sum, item) => sum + toPaise(item.price) * item.quantity, 0)
    const order = calculateOrderTotals(subtotalPaise / 100)
    return {
      itemCount,
      subtotal: subtotalPaise / 100,
      delivery: Math.round(order.delivery * 100) / 100,
      total: Math.round(order.total * 100) / 100,
    }
  }, [items])

  const value = useMemo<CartContextValue>(() => ({
    items,
    ...totals,
    addItem: (product) => setItems(current => {
      if (!Number.isFinite(product.price) || product.price < 0 || !product.id.trim()) return current
      const existing = current.find(item => item.id === product.id)
      if (existing) return current.map(item => item.id === product.id
        ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) }
        : item)
      return [...current, { ...product, quantity: 1 }]
    }),
    increaseQuantity: (productId) => setItems(current => current.map(item => item.id === productId
      ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) }
      : item)),
    decreaseQuantity: (productId) => setItems(current => current.map(item => item.id === productId
      ? { ...item, quantity: Math.max(1, item.quantity - 1) }
      : item)),
    removeItem: (productId) => setItems(current => current.filter(item => item.id !== productId)),
  }), [items, totals])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
