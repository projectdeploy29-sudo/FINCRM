import { lazy, Suspense, useEffect, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import connectedToolsImage from '../assets/features/key features.png'
import useMouseParallax from '../hooks/useMouseParallax'
import useCountUp from '../hooks/useCountUp'
import Reveal from './Reveal'
import './LandingPage.css'
import './HomeExperience.css'

const ToolOrbit = lazy(() => import('./ToolOrbit'))

const valueCards = [
  { icon: '↗', tone: 'red', title: 'Move leads forward', body: 'See each opportunity by stage, owner, and next step across the lending journey.' },
  { icon: '◷', tone: 'indigo', title: 'Keep follow-ups on track', body: 'Bring today’s tasks and customer conversations together so nothing gets lost.' },
  { icon: '▥', tone: 'teal', title: 'Understand the work', body: 'Review pipeline, payments, and team activity through clear reports.' },
]

const features = [
  { name: 'Dashboard', eyebrow: 'ONE CLEAR OVERVIEW', description: 'Start the day with the work that needs attention, a pulse on the pipeline, and today’s follow-ups.' },
  { name: 'Pipeline', eyebrow: 'LEADS IN MOTION', description: 'Keep ownership and progress visible as every opportunity moves from first contact to a decision.' },
  { name: 'Reports', eyebrow: 'A VIEW OF THE WORK', description: 'Turn lending activity into useful summaries for your next team conversation.' },
  { name: 'AI assistant', eyebrow: 'A HELPING HAND', description: 'Ask questions about your workspace and get help finding your next step.' },
  { name: 'Connected tools', eyebrow: 'THE WHOLE WORKFLOW', description: 'Bring records, messages, follow-ups, payments, and plans into one finance workspace.' },
]

function DashboardMockup({ onPointerMove }) {
  const [leadsRef, leadCount] = useCountUp(128)
  const [followupsRef, followupCount] = useCountUp(34)
  const [paymentsRef, paymentCount] = useCountUp(42)
  return <div className="hero-visual" onPointerMove={onPointerMove}>
    <div className="hero-visual-glow" />
    <img className="hero-dragon-watermark" src={logoUrl} alt="" aria-hidden="true" />
    <div className="crm-window" aria-label="Illustrative Auron FIN CRM dashboard">
      <header className="crm-topbar"><span className="crm-brand"><img src={logoUrl} alt="" /> AURON <i>FIN CRM</i></span><span className="crm-topbar-date">Workspace overview <b>Today⌄</b></span><span className="crm-avatar">A</span></header>
      <div className="crm-content">
        <div className="crm-greeting"><span>YOUR FINANCE WORKSPACE</span><h2>Good morning, Aarav</h2><p>Here’s a clear view of what’s moving today.</p></div>
        <div className="crm-metrics">
          <article ref={leadsRef}><span>Active leads</span><strong>{leadCount}</strong><small className="crm-up">↗ 12 this week</small><i className="metric-trend trend-red" /></article>
          <article ref={followupsRef}><span>Follow-ups due</span><strong>{followupCount}</strong><small>Across 3 teams</small><i className="metric-trend trend-indigo" /></article>
          <article ref={paymentsRef}><span>Payments tracked</span><strong>₹{(paymentCount / 10).toFixed(1)}L</strong><small>Illustrative sample</small><i className="metric-trend trend-teal" /></article>
        </div>
        <div className="crm-detail-grid">
          <section className="crm-pipeline"><div className="crm-widget-head"><div><b>Lead pipeline</b><small>Progress by stage</small></div><span>•••</span></div><div className="crm-chart-area"><div className="crm-chart-labels"><span>₹8L</span><span>₹4L</span><span>₹0</span></div><svg viewBox="0 0 360 112" role="img" aria-label="Illustrative pipeline trend chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--brand-coral)" stopOpacity=".28"/><stop offset="1" stopColor="var(--brand-coral)" stopOpacity="0"/></linearGradient></defs><path className="crm-chart-fill" d="M0 86 C30 72 34 75 60 62 S104 71 130 49 S172 65 202 37 S248 55 275 31 S320 43 360 10 V112 H0Z"/><path className="crm-chart-line" d="M0 86 C30 72 34 75 60 62 S104 71 130 49 S172 65 202 37 S248 55 275 31 S320 43 360 10"/><circle cx="275" cy="31" r="4"/></svg><div className="crm-chart-months"><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div></div></section>
          <section className="crm-followups"><div className="crm-widget-head"><div><b>Next follow-ups</b><small>Keep the next step close</small></div><span className="crm-count">3</span></div>{[['SM','Shree Motors','Today · 10:30 AM','red'],['PN','Priya Nair','Today · 1:15 PM','indigo'],['VK','Vikram Kumar','Tomorrow · 9:00 AM','teal']].map(([initials,name,time,tone]) => <div className="crm-followup-row" key={name}><span className={`crm-person ${tone}`}>{initials}</span><span><b>{name}</b><small>{time}</small></span><i>›</i></div>)}</section>
        </div>
        <div className="crm-footer-note"><span className="status-dot" /> Illustrative workspace preview <span>India · INR</span></div>
      </div>
    </div>
    <div className="floating-stat stat-leads"><span className="float-icon red">↗</span><span><small>ACTIVE LEADS</small><b>128 <i>+12%</i></b></span></div>
    <div className="floating-stat stat-followups"><span className="float-icon indigo">◷</span><span><small>FOLLOW-UPS DUE</small><b>34 <i>today</i></b></span></div>
    <div className="floating-stat stat-payments"><span className="float-icon teal">₹</span><span><small>PAYMENTS TRACKED</small><b>₹4.2L <i>sample</i></b></span></div>
  </div>
}

function FeaturePreview({ active }) {
  if (active === 1) return <div className="mock-board">{[['New', 'red', 'Rohan Mehta', '₹2,40,000'], ['In review', 'indigo', 'Maya Finance', '₹5,10,000'], ['Approved', 'teal', 'Karan Shah', '₹1,75,000']].map(([stage,tone,name,amount]) => <div className="mock-board-column" key={stage}><div className="mock-column-title"><i className={tone} />{stage}<span>02</span></div><article><small>PERSONAL LOAN · {tone === 'red' ? 'NEW' : 'UPDATED'}</small><b>{name}</b><strong>{amount}</strong><span>Next follow-up <i>Today</i></span></article><article className="mock-card-muted"><small>BUSINESS LOAN</small><b>Northstar Retail</b><strong>₹3,80,000</strong><span>Owner · A. Kumar</span></article></div>)}</div>
  if (active === 2) return <div className="mock-report"><div className="mock-report-score"><span>COLLECTION OVERVIEW</span><strong>₹18.6L</strong><small><i>↗ 8.4%</i> this month</small></div><svg viewBox="0 0 520 190" role="img" aria-label="Illustrative monthly collection report"><path d="M20 152 C72 136 90 105 135 117 S213 72 257 97 S334 45 380 65 S451 28 500 22" fill="none" stroke="var(--chart-3)" strokeWidth="4" strokeLinecap="round"/><path d="M20 163 C72 157 90 142 135 147 S213 112 257 129 S334 105 380 112 S451 86 500 92" fill="none" stroke="var(--chart-5)" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 8"/><path d="M20 20H500M20 66H500M20 112H500M20 158H500" stroke="currentColor" opacity=".09"/><g fill="currentColor" opacity=".55" fontSize="11"><text x="22" y="184">Aug</text><text x="136" y="184">Sep</text><text x="252" y="184">Oct</text><text x="368" y="184">Nov</text><text x="480" y="184">Dec</text></g></svg><div className="mock-legend"><span><i className="teal"/>Collected</span><span><i className="indigo"/>Expected</span></div></div>
  if (active === 3) return <div className="mock-ai"><span className="mock-ai-mark">✳</span><div className="mock-ai-chat"><small>AURON ASSISTANT</small><p>Which leads need a follow-up today?</p><div><i>✳</i><span>34 follow-ups are due today. 12 are high priority. Want to review them by team or due time?<b className="typing-cursor" /></span></div><button type="button">Show high priority <span>↗</span></button></div></div>
  if (active === 4) return <div className="mock-connected"><div className="mock-connected-orbit"><span>FIN<br/>CRM</span><i className="connected-node node-one">↗</i><i className="connected-node node-two">◷</i><i className="connected-node node-three">₹</i><i className="connected-node node-four">▥</i></div><div><span className="preview-eyebrow">ONE WORKSPACE</span><h3>Every next step, connected.</h3><p>Customer records, messages, follow-ups, payments, and reports work together in context.</p><img src={connectedToolsImage} loading="lazy" alt="Auron CRM tools overview" /></div></div>
  return <div className="mock-dashboard"><div className="mock-dashboard-sidebar"><b>AURON</b>{['Overview','My tasks','Leads','Payments','Reports'].map((item,index) => <span className={index === 0 ? 'selected' : ''} key={item}><i>{['◫','◷','↗','₹','▥'][index]}</i>{item}</span>)}</div><div className="mock-dashboard-main"><div className="mock-dashboard-heading"><span><small>MONDAY, 30 NOVEMBER</small><b>Your work, at a glance.</b></span><i>Today⌄</i></div><div className="mock-kpis"><span><small>OPEN LEADS</small><b>128 <i>↗ 12%</i></b></span><span><small>DUE TODAY</small><b>34 <i>Across teams</i></b></span><span><small>COLLECTIONS</small><b>₹4.2L <i>Sample</i></b></span></div><div className="mock-dashboard-bottom"><div><span>Pipeline activity</span><div className="mock-bars">{[36,52,43,72,55,86,66,97,72,89,62,100].map((height,index)=><i key={index} style={{height:`${height}%`}} />)}</div></div><div><span>Today’s focus</span>{[['Verify documents','10:30 AM'],['Call Priya Nair','1:15 PM'],['Review repayments','3:00 PM']].map(([task,time])=><p key={task}><i/>{task}<small>{time}</small></p>)}</div></div></div></div>
}

function FeatureShowcase() {
  const [active, setActive] = useState(0)
  return <section className="home-showcase" aria-labelledby="showcase-heading">
    <Reveal className="section-heading"><span className="eyebrow">TOOLS FOR THE WORK BEHIND EVERY DECISION</span><h2 id="showcase-heading">One clear space for <em>every next step.</em></h2><p>See how the everyday pieces of lending work fit together.</p></Reveal>
    <div className="showcase-shell">
      <div className="showcase-tabs" role="tablist" aria-label="CRM features">{features.map((feature,index)=><button type="button" role="tab" id={`feature-tab-${index}`} aria-controls="feature-panel" aria-selected={active===index} className={active===index?'active':''} key={feature.name} onClick={()=>setActive(index)}><span>0{index+1}</span><b>{feature.name}</b><i>↗</i></button>)}</div>
      <div className="showcase-panel" id="feature-panel" role="tabpanel" aria-labelledby={`feature-tab-${active}`} key={active}><div className="showcase-panel-head"><span>{features[active].eyebrow}</span><i><b/> PRODUCT PREVIEW</i></div><FeaturePreview active={active}/><p>{features[active].description}</p></div>
    </div>
  </section>
}

export default function LandingPage({ onNavigate }) {
  const parallax = useMouseParallax()
  const [showDemoPill, setShowDemoPill] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('.public-home .home-hero')
    if (!hero) return undefined
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const pastHero = hero.getBoundingClientRect().bottom < 0
        const finalCta = document.querySelector('.public-home .home-final-cta')
        const footer = document.querySelector('.home-footer')
        const nearBottomCta = (finalCta && finalCta.getBoundingClientRect().top < window.innerHeight - 36)
          || (footer && footer.getBoundingClientRect().top < window.innerHeight - 20)
        setShowDemoPill(pastHero && !nearBottomCta)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  function cardParallax(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    event.currentTarget.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`)
    event.currentTarget.style.setProperty('--spot-x', `${((x + .5) * 100).toFixed(1)}%`)
    event.currentTarget.style.setProperty('--spot-y', `${((y + .5) * 100).toFixed(1)}%`)
  }
  function resetCardParallax(event) {
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
    event.currentTarget.style.removeProperty('--spot-x')
    event.currentTarget.style.removeProperty('--spot-y')
  }
  return <main className="public-home" id="home-main">
    <section className="home-hero" id="home-top">
      <div className="hero-atmosphere"><i/><i/><span/></div>
      <Reveal className="hero-copy"><span className="hero-kicker"><i/> FINANCE WORKFLOWS, CONNECTED</span><h1>Bring every lending relationship into <em>focus.</em></h1><p>Auron FIN CRM helps finance teams manage leads, follow-ups, repayment activity, and performance from one organized workspace.</p><div className="hero-actions"><button type="button" className="button-primary" onClick={()=>onNavigate('plans')}>Explore plans <span>↗</span></button><button type="button" className="button-quiet" onClick={()=>onNavigate('demo')}>Request a free demo <span>→</span></button></div><div className="hero-proof"><span><i>✓</i> Clear ownership</span><b/><span><i>✓</i> Practical follow-ups</span><b/><span><i>✓</i> Useful reporting</span></div></Reveal>
      <DashboardMockup onPointerMove={parallax}/>
      <span className="hero-footnote">BUILT FOR LENDING TEAMS ACROSS INDIA <i/> INR · ASIA/KOLKATA</span>
    </section>

    <section className="keyword-marquee" aria-label="Auron FIN CRM features"><div className="marquee-track">{Array.from({length:2},(_,repeat)=><div key={repeat} aria-hidden={repeat===1}>{['Lead ownership','Follow-up clarity','Payment context','Team visibility','Reports that explain','11 connected work areas'].map((item,index)=><span key={`${item}-${index}`}>{item}<i>•</i></span>)}</div>)}</div></section>

    <section className="home-values"><Reveal className="section-heading"><span className="eyebrow">BUILT AROUND YOUR WORK</span><h2>Move from first conversation to <em>confident decisions.</em></h2><p>Keep important details connected so everyone knows what happened and what comes next.</p></Reveal><div className="value-grid">{valueCards.map((card,index)=><Reveal className="value-card" key={card.title} delay={index*90}><div className="value-card-surface" onPointerMove={cardParallax} onPointerLeave={resetCardParallax}><span className={`value-icon ${card.tone}`}>{card.icon}</span><small>0{index+1} / THE ADVANTAGE</small><h3>{card.title}</h3><p>{card.body}</p><i className="card-arrow">↗</i></div></Reveal>)}</div></section>

    <FeatureShowcase />

    <section className="landing-sidebar-tour orbit-section" id="tool-orbit" aria-labelledby="sidebar-tour-title"><Reveal className="sidebar-tour-heading"><span className="eyebrow">EVERYTHING IN ITS PLACE</span><h2 id="sidebar-tour-title">A clear path through <em>your work.</em></h2><p>Explore the 11 connected tools that keep lending work in one clear space.</p><div className="journey-note"><span>11</span><small>connected tools<br/>one shared workspace</small></div></Reveal><Suspense fallback={<div className="orbit-loading" role="status">Bringing the tools into view…</div>}><ToolOrbit onNavigate={onNavigate}/></Suspense></section>

    <section className="home-stepper"><Reveal className="section-heading"><span className="eyebrow">A CONNECTED WAY TO WORK</span><h2>Know what happened.<br/><em>Know what comes next.</em></h2><p>Move through the customer journey with one view from the first record to the team review.</p></Reveal><div className="stepper-track"><span className="stepper-progress"/><div className="stepper-steps">{[['01','Capture','Keep customer and lead records organized.','↗'],['02','Coordinate','Assign owners and plan the next follow-up.','◷'],['03','Review','See pipeline and payment activity in reports.','▥']].map(([number,title,description,icon],index)=><Reveal className="stepper-step" delay={index*130} key={number}><span className="stepper-icon">{icon}</span><small>STEP {number}</small><h3>{title}</h3><p>{description}</p></Reveal>)}</div></div></section>

    <section className="teaser-grid"><Reveal id="plans" className="teaser-card plans-teaser"><span className="eyebrow">PLANS FOR YOUR NEXT STAGE</span><h2>The right workspace<br/>for your team.</h2><p>Compare capacity and features from our live plan catalog. Pricing is always current with the backend.</p><button type="button" className="button-primary" onClick={()=>onNavigate('plans')}>Explore plans <span>↗</span></button><div className="teaser-orbit teaser-orbit-red"><i/><i/><i/></div></Reveal><Reveal id="demo-request" className="teaser-card demo-teaser" delay={100}><span className="eyebrow">14 DAYS · NO PAYMENT REQUIRED</span><h2>See your work<br/>in a clearer light.</h2><p>Request a demo workspace with staff accounts, lead records, and AI tokens to explore.</p><button type="button" className="button-light" onClick={()=>onNavigate('demo')}>Request a free demo <span>→</span></button><div className="demo-perks"><span>2 staff accounts</span><i/><span>2 lead records</span><i/><span>50 AI tokens</span></div></Reveal></section>

    <section className="home-final-cta"><div><span className="eyebrow">YOUR TEAM’S NEXT STEP STARTS HERE</span><h2>Move every lending workflow <em>forward.</em></h2><p>One workspace for the people, follow-ups, and decisions that move lending forward.</p></div><div className="final-cta-actions"><button type="button" className="button-primary" onClick={()=>onNavigate('demo')}>See Auron in action <span>↗</span></button><button type="button" className="button-quiet" onClick={()=>onNavigate('login')}>Already have an account? Sign in</button></div><img className="home-cta-dragon" src={logoUrl} alt="" aria-hidden="true"/></section>
    {showDemoPill&&<button type="button" className="mobile-demo-pill" onClick={()=>onNavigate('demo')}>Request free demo <span aria-hidden="true">↗</span></button>}
  </main>
}
