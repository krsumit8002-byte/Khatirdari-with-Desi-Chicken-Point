import { useState } from 'react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import FeedbackForm from './components/FeedbackForm'
import { menuCategories, menuProducts } from './data/menu'
import { CartProvider } from './context/CartContext'

function AssetImage({ label, src, className = '' }: { label: string; src: string; className?: string }) {
  return <div className={`asset-placeholder asset-image ${className}`}><img src={src} alt={label} /></div>
}

function WebsiteContent() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? '')
  const visibleProducts = menuProducts.filter(product => product.categoryId === activeCategory)

  return (
    <main className="page-shell">
      <Navigation />
      <section className="hero" id="home">
        <div className="hero-copy">
          <h1>Desi Style<br />Chicken</h1>
          <p className="tagline">Smoky &amp; Juicy</p>
          <a className="button button-brown" href="#menu">Order Now</a>
        </div>
        <AssetImage className="hero-photo" label="Grilled chicken" src="/images/hero-chicken.jpg" />
      </section>

      <section className="menu-section" id="menu">
        <h2>Our Menu</h2>
        <div className="category-list" aria-label="Menu categories">
          {menuCategories.map(category => <button type="button" key={category.id} className={activeCategory === category.id ? 'active' : ''} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}
        </div>
        <div className="product-grid">
          {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="quick-order" aria-labelledby="quick-order-title">
        <h2 id="quick-order-title">Order in 1 Click!</h2>
        <div className="quick-order-grid">
          <div className="quick-order-copy">
            <span className="brand brand-inline">Desi Chicken Point</span>
            <a className="button button-olive" href="https://wa.me/918210124546">Order on WhatsApp</a>
            <p>Smoky BBQ Flavors</p><p>Fresh Organic Ingredients</p><p>100% Fresh and Tender Chicken</p>
          </div>
          <div><AssetImage className="map-photo" label="Map image shown on the original website" src="/images/location-map.jpg" /><p className="map-caption">Knowledge Park 2, Greater Noida</p></div>
        </div>
      </section>

      <section className="content-panel about-panel" id="about">
        <h2>Welcome to Desi Chicken Point</h2>
        <div className="about-copy">
          <p>Hum aapke liye laate hain asli desi swad wala chicken, jo tayar hota hai fresh ingredients aur traditional masalon ke saath.</p>
          <p>Hamari khaasiyat hai smoky bhatti style cooking, jo har bite ko banati hai juicy aur tasty.</p>
          <p>Hum hygiene aur quality ka poora dhyan rakhte hain, taki aapko mile best taste aur safe food.</p>
          <p>Fast delivery ke saath hum aapke ghar tak garma-garam chicken pahuchate hain.</p>
          <p>Aapka trust aur satisfaction hamari sabse badi priority hai.</p>
        </div>
      </section>

      <section className="content-panel contact-panel" id="contact">
        <h2>Contact Us</h2>
        <div className="contact-grid">
          <a className="contact-card" href="tel:+918210124546"><strong>Phone</strong><span>+91 8210124546</span><span>Call us for orders</span></a>
          <div className="contact-card"><strong>Location</strong><span>Knowledge Park 2</span><span>Greater Noida</span></div>
          <div className="contact-card"><strong>Hours</strong><span>5 PM – 11 PM</span><span>Free Delivery</span></div>
          <a className="contact-card" href="https://wa.me/918210124546"><strong>WhatsApp</strong><span>+91 8210124546</span><span>Message us to order</span></a>
        </div>
      </section>

      <section className="content-panel feedback-panel" id="feedback">
        <h2>Share Your Feedback</h2>
        <FeedbackForm />
      </section>

      <Footer />
    </main>
  )
}

export default function App() {
  return <CartProvider><WebsiteContent /></CartProvider>
}
