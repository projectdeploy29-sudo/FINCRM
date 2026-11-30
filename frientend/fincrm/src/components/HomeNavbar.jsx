import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import './HomeChrome.css'

const links = [
  ['home', 'Home'], ['plans', 'Plans'], ['demo', 'Free demo'],
  ['about', 'About us'], ['contact', 'Contact us'], ['user-manual', 'User manual'],
]

function ThemeGlyph({ theme }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{theme === 'dark' ? <><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></> : <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/>}</svg>
}

function DemoButton({ onClick }) {
  return <button type="button" className="home-demo-button" onClick={onClick}>Request free demo <span aria-hidden="true">↗</span></button>
}

export default function HomeNavbar({ onNavigate, theme, onToggleTheme, currentPage = 'home' }) {
  const [active, setActive] = useState(currentPage)
  const [compact, setCompact] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const navRef = useRef(null)
  const linkRefs = useRef(new Map())
  const menuRef = useRef(null)
  const menuToggleRef = useRef(null)
  const menuCloseRef = useRef(null)

  useLayoutEffect(() => {
    const measure = () => {
      const activeButton = linkRefs.current.get(active)
      const nav = navRef.current
      if (!nav) return
      if (!activeButton) { setPill({ left: 0, width: 0 }); return }
      const buttonRect = activeButton.getBoundingClientRect()
      const navRect = nav.getBoundingClientRect()
      setPill({ left: buttonRect.left - navRect.left, width: buttonRect.width })
    }
    const frame = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', measure) }
  }, [active, compact])

  useEffect(() => {
    let previousY = window.scrollY
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const currentY = window.scrollY
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight
        setProgress(maxScroll > 0 ? currentY / maxScroll : 0)
        if (currentY > 76 && currentY > previousY + 2) setCompact(true)
        else if (currentY < previousY - 2 || currentY <= 76) setCompact(false)
        previousY = currentY
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (currentPage !== 'home') {
      setActive(links.some(([id]) => id === currentPage) ? currentPage : '')
      return undefined
    }
    if (!('IntersectionObserver' in window)) return undefined
    let observer
    const attach = () => {
      const targets = [['plans', 'plans'], ['demo-request', 'demo']].map(([id, page]) => ({ node: document.getElementById(id), page })).filter((item) => item.node)
      if (!targets.length) return false
      observer?.disconnect()
      observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0]
        if (visible) setActive(targets.find((item) => item.node === visible.target)?.page || 'home')
        else if (window.scrollY < 250) setActive('home')
      }, { rootMargin: '-28% 0px -52% 0px', threshold: [0,.1,.25,.5] })
      targets.forEach(({node})=>observer.observe(node))
      return true
    }
    if (attach()) return () => observer?.disconnect()
    const content = document.querySelector('.public-route-view') || document.body
    const mutation = new MutationObserver(() => { if (attach()) mutation.disconnect() })
    mutation.observe(content, { childList: true, subtree: true })
    return () => { observer?.disconnect(); mutation.disconnect() }
  }, [currentPage])

  useEffect(() => {
    if (!menuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => menuCloseRef.current?.focus())
    const keydown = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); setMenuOpen(false); menuToggleRef.current?.focus(); return }
      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = [...menuRef.current.querySelectorAll('button:not([disabled]),a[href]')].filter((element)=>element.getAttribute('aria-hidden')!=='true')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', keydown)
    return () => { cancelAnimationFrame(frame); document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', keydown) }
  }, [menuOpen])

  function go(page) {
    setMenuOpen(false)
    onNavigate(page)
  }

  return <>
    <a className="home-skip-link" href="#home-main">Skip to content</a>
    <header className={`home-navbar${compact?' is-compact':''}${menuOpen?' menu-open':''}`}>
      <button type="button" className="home-wordmark" onClick={()=>go('home')} aria-label="Auron FIN CRM home"><img src={logoUrl} alt="Auron dragon mark"/><span><strong>AURON</strong> FIN CRM</span></button>
      <nav className="home-nav-desktop" aria-label="Home page navigation" ref={navRef}>
        <span className="home-nav-active-pill" aria-hidden="true" style={{width:pill.width,transform:`translateX(${pill.left}px)`}}/>
        {links.map(([id,label])=><button type="button" ref={(node)=>{if(node)linkRefs.current.set(id,node);else linkRefs.current.delete(id)}} className={active===id?'active':''} aria-current={active===id?'page':undefined} key={id} onClick={()=>go(id)}>{label}</button>)}
      </nav>
      <div className="home-nav-actions">
        <button type="button" className="home-theme-toggle" aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} aria-pressed={theme==='dark'} onClick={onToggleTheme}><ThemeGlyph theme={theme}/></button>
        <button type="button" className="home-signin-button" onClick={()=>go('login')}>Sign in</button>
        <DemoButton onClick={()=>go('demo')}/>
      </div>
      <button ref={menuToggleRef} type="button" className="home-menu-toggle" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="home-mobile-menu" onClick={()=>setMenuOpen((value)=>!value)}><span/><span/><span/></button>
      <div className="home-nav-progress" aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div>
    </header>
    <div ref={menuRef} id="home-mobile-menu" className={`home-mobile-menu${menuOpen?' is-open':''}`} aria-hidden={!menuOpen}>
      <div className="home-mobile-menu-head"><span className="home-mobile-mark"><img src={logoUrl} alt=""/> AURON FIN CRM</span><button ref={menuCloseRef} type="button" className="home-mobile-close" aria-label="Close navigation" onClick={()=>{setMenuOpen(false);menuToggleRef.current?.focus()}}>×</button></div>
      <nav aria-label="Mobile home navigation">{links.map(([id,label],index)=><button type="button" className={active===id?'active':''} aria-current={active===id?'page':undefined} key={id} style={{'--menu-index':index}} onClick={()=>go(id)}>{label}<span>↗</span></button>)}</nav>
      <div className="home-mobile-bottom"><button type="button" className="home-mobile-theme" onClick={onToggleTheme}><ThemeGlyph theme={theme}/>{theme==='dark'?'Light appearance':'Dark appearance'}</button><button type="button" className="home-mobile-signin" onClick={()=>go('login')}>Sign in</button><DemoButton onClick={()=>go('demo')}/></div>
    </div>
    {menuOpen&&<button type="button" className="home-menu-scrim" aria-label="Close navigation" onClick={()=>{setMenuOpen(false);menuToggleRef.current?.focus()}}/>}
  </>
}
