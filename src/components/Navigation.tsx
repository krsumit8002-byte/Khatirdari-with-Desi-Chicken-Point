import { useState } from 'react'
import Cart from './cart/Cart'

const links = [
  ['Home', '#home'],
  ['Menu', '#menu'],
  ['About', '#about'],
  ['Contact', '#contact'],
  ['Feedback', '#feedback'],
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Desi Chicken Point home">Desi Chicken Point</a>
      <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(open => !open)}>
        <span aria-hidden="true">☰</span><span>{menuOpen ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="main-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-phone" href="tel:+918210124546" aria-label="Call Desi Chicken Point">☎</a>
      <a className="header-phone whatsapp-mark" href="https://wa.me/918210124546" aria-label="WhatsApp Desi Chicken Point">◉</a>
      <Cart />
    </header>
  )
}
