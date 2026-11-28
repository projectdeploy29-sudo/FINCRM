import logoUrl from '../assets/logo.jpg'
import './PublicSiteFooter.css'

const footerLinks = [
  ['plans', 'Plans'],
  ['faqs', 'FAQs'],
  ['terms', 'Terms & conditions'],
  ['contact', 'Contact us'],
  ['privacy-policy', 'Privacy Policy'],
  ['login', 'Sign in'],
]

export default function PublicSiteFooter({ onNavigate }) {
  return <footer className="public-site-footer">
    <div className="public-site-footer-main">
      <button type="button" className="public-site-footer-brand" onClick={() => onNavigate('home')} aria-label="Auron FIN CRM home">
        <img src={logoUrl} alt="" />
        <span><strong>AURON FIN CRM</strong><small>Customer and finance workflows, connected.</small></span>
      </button>
      <div className="public-site-footer-note"><span>NEED A HAND?</span><p>Visit Contact us for product and company information.</p><button type="button" onClick={() => onNavigate('contact')}>Contact us <span aria-hidden="true">↗</span></button></div>
      <nav className="public-site-footer-links" aria-label="Footer navigation">
        <span>EXPLORE</span>
        {footerLinks.map(([id, label]) => <button type="button" key={id} onClick={() => onNavigate(id)}>{label}</button>)}
      </nav>
    </div>
    <div className="public-site-footer-bottom">
      <span>© {new Date().getFullYear()} Auron FIN CRM. All rights reserved.</span>
      <span>Developed by <a href="https://alphaauron.com/" target="_blank" rel="noopener noreferrer">Alpha Auron</a></span>
    </div>
  </footer>
}
