import type { MenuProduct } from '../data/menu'
import { useCart } from '../context/CartContext'

type ProductCardProps = { product: MenuProduct }

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        {product.description && <p>{product.description}</p>}
        <div className="product-buy"><strong>₹{product.price}</strong><button type="button" onClick={() => addItem(product)}>Add to Cart</button></div>
      </div>
    </article>
  )
}
