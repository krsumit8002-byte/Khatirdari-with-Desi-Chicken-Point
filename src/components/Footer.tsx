const footerLinks = [
  ['Home', '#home'],
  ['Menu', '#menu'],
  ['About', '#about'],
  ['Contact', '#contact'],
  ['Feedback', '#feedback'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#home">Desi Chicken Point</a>
          <p className="footer-tagline">Smoky &amp; Juicy</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <h2>Quick Links</h2>
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-contact">
          <h2>Visit &amp; Contact</h2>
          <a href="tel:+918210124546">+91 8210124546</a>
          <span>Knowledge Park 2, Greater Noida</span>
          <span>Opening hours: 5 PM – 11 PM</span>
          <a className="footer-whatsapp" href="https://wa.me/918210124546" target="_blank" rel="noreferrer">WhatsApp us</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Desi Chicken Point</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
