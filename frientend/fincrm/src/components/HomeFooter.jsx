import { useEffect, useRef, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import './HomeChrome.css'

const productLinks = [
  ['Dashboard', 0], ['Pipeline', 1], ['Reports', 2], ['AI assistant', 3], ['Plans', 'plans'],
]
const companyLinks = [
  ['About us', 'about'], ['Contact us', 'contact'], ['FAQs', 'faqs'], ['User manual', 'user-manual'],
]
const legalLinks = [
  ['Terms & conditions', 'terms'], ['Privacy Policy', 'privacy-policy'], ['Sign in', 'login'],
]

function BrandGlyph({ type }) {
  if (type === 'mail') return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>
  if (type === 'web') return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.4 2.4 3.4 5.3 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.3-3.4-8.5s1-6.1 3.4-8.5Z"/></svg>
  if (type === 'phone') return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.2 3.5h3L11.5 8l-2 1.8a15 15 0 0 0 4.7 4.7l1.8-2 4.5 1.3v3c0 1.4-1.2 2.6-2.6 2.6A14.9 14.9 0 0 1 4.6 6.1c0-1.4 1.2-2.6 2.6-2.6Z"/></svg>
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>
}

function FooterLinks({ title, links, onNavigate, isProduct = false, delay = 0 }) {
  return <div className="home-footer-column footer-reveal" style={{'--footer-delay':`${delay}ms`}}><h3>{title}</h3>{links.map(([label,destination])=><button type="button" key={label} onClick={()=>{
    if (isProduct && typeof destination === 'number') {
      const openFeature = () => {
        const tab = document.getElementById(`feature-tab-${destination}`)
        if (!tab) return false
        tab.click()
        document.getElementById('showcase-heading')?.scrollIntoView({behavior:'smooth',block:'start'})
        return true
      }
      if (openFeature()) return
      onNavigate('home')
      let attempts = 0
      const waitForHome = () => {
        if (openFeature() || attempts++ >= 180) return
        requestAnimationFrame(waitForHome)
      }
      requestAnimationFrame(waitForHome)
      return
    }
    onNavigate(destination)
  }}>{label}</button>)}</div>
}

export default function HomeFooter({ onNavigate }) {
  const footerRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setRevealed(true); return undefined }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setRevealed(true)
      observer.disconnect()
    }, { threshold: .06 })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])
  return <footer ref={footerRef} className={`home-footer${revealed?' is-revealed':''}`}>
    <div className="home-footer-top footer-reveal"><div><span>READY TO SEE THE WHOLE PICTURE?</span><h2>Bring every lending relationship into <em>focus.</em></h2></div><button type="button" onClick={()=>onNavigate('demo')}>Request free demo <span>↗</span></button></div>
    <div className="home-footer-grid">
      <div className="home-footer-brand footer-reveal" style={{'--footer-delay':'50ms'}}><button type="button" className="footer-brand-lockup" onClick={()=>onNavigate('home')}><img src={logoUrl} alt="Auron dragon mark"/><span><strong>AURON</strong> FIN CRM</span></button><p>Customer and finance workflows, connected.</p><small>India <i/> Built for INR-first lending teams</small><div className="footer-socials" aria-label="Connect with Alpha Auron"><a href="https://alphaauron.com/" target="_blank" rel="noopener noreferrer" aria-label="Alpha Auron website"><BrandGlyph type="web"/></a><a href="mailto:contact@alphaauron.com" aria-label="Email Alpha Auron"><BrandGlyph type="mail"/></a><a href="tel:+916303059843" aria-label="Call Alpha Auron"><BrandGlyph type="phone"/></a></div></div>
      <FooterLinks title="Product" links={productLinks} onNavigate={onNavigate} isProduct delay={100}/>
      <FooterLinks title="Company" links={companyLinks} onNavigate={onNavigate} delay={150}/>
      <FooterLinks title="Legal" links={legalLinks} onNavigate={onNavigate} delay={200}/>
      <div className="home-footer-contact footer-reveal" style={{'--footer-delay':'250ms'}}><div className="footer-contact-glow"/><span>NEED A HAND?</span><h3>We’re here to help.</h3><p>Talk with the team about getting started or finding the right plan.</p><button type="button" onClick={()=>onNavigate('contact')}>Contact us <span>↗</span></button><i className="footer-contact-spark">✳</i></div>
    </div>
    <div className="home-footer-wordmark" aria-hidden="true"><span>AURON</span><img src={logoUrl} alt=""/></div>
    <div className="home-footer-bottom"><span>© 2026 Auron FIN CRM. All rights reserved.</span><span>Developed by <a href="https://alphaauron.com/" target="_blank" rel="noopener noreferrer">Alpha Auron</a></span><button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top <span>↑</span></button></div>
  </footer>
}
