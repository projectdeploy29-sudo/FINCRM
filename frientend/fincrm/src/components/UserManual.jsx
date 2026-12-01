import { useEffect, useMemo, useRef, useState } from 'react'
import useTheme from '../hooks/useTheme'
import logoUrl from '../assets/logo.jpg'
import {
  MANUAL_PDF_PATH,
  manualAudienceTargets,
  manualCopy,
  manualQuickNavigation,
  manualScreenshots,
  manualSections,
} from './userManualData'
import './UserManual.css'

const MANUAL_MODE_KEY = 'auron_user_manual_device'

function getSavedMode() {
  try {
    const saved = localStorage.getItem(MANUAL_MODE_KEY)
    return saved === 'desktop' || saved === 'mobile' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}

function getViewportMode() {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? 'desktop' : 'mobile'
}

function Icon({ name, size = 18, className = '' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 16v4h16v-4" /></>,
    external: <><path d="M13 5h6v6" /><path d="m19 5-9 9" /><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z" />,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3.5 9h17M3.5 15h17M12 3c2.3 2.4 3.4 5.4 3.4 9s-1.1 6.6-3.4 9c-2.3-2.4-3.4-5.4-3.4-9S9.7 5.4 12 3Z" /></>,
    devices: <><rect x="3" y="4" width="13" height="11" rx="1.5" /><path d="M7 19h5m-2.5-4v4" /><rect x="17" y="8" width="4" height="11" rx="1" /></>,
    screen: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.2 1-1.3 2.3-1.5-.5a7.6 7.6 0 0 1-1.5.9l-.3 1.6h-2.7l-.3-1.6a7.6 7.6 0 0 1-1.5-.9l-1.5.5-1.3-2.3 1.2-1a7 7 0 0 1 0-1.8l-1.2-1 1.3-2.3 1.5.5a7.6 7.6 0 0 1 1.5-.9l.3-1.6h2.7l.3 1.6a7.6 7.6 0 0 1 1.5.9l1.5-.5 1.3 2.3-1.2 1a7 7 0 0 1 0 1.7Z" transform="translate(-1.1 -1.1) scale(1.1)" /></>,
    wifi: <><path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 3a4.8 4.8 0 0 1 6 0" /><circle cx="12" cy="19" r=".8" /></>,
    document: <><path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M9 12h6m-6 4h6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M7 3H4.8A1.8 1.8 0 0 0 3 4.8C3 13.7 10.3 21 19.2 21a1.8 1.8 0 0 0 1.8-1.8V17l-4-2-2 2a14 14 0 0 1-6-6l2-2-2-4Z" />,
    shield: <><path d="M12 3 20 6v5c0 5-3.3 8.4-8 10-4.7-1.6-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2m-5 6v-4h2v4" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1.3A5.7 5.7 0 0 1 8.7 13h.6a5.7 5.7 0 0 1 5.7 5.7V20H3Z" /><path d="M16 5.2a3 3 0 0 1 0 5.7m2 2.2a5 5 0 0 1 3 4.6V20h-3" /></>,
    team: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M2.5 20v-1a5.5 5.5 0 0 1 11 0v1m1-4a4.7 4.7 0 0 1 7 4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9m-3 3 3 3m-6 0 3 3" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    tip: <><path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4.3 12.5c.8.6 1.3 1.4 1.3 2.5h6c0-1.1.5-1.9 1.3-2.5A7 7 0 0 0 12 2Z" /></>,
    warning: <><path d="m12 3 10 18H2L12 3Z" /><path d="M12 9v5m0 3h.01" /></>,
    sparkles: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
    check: <path d="m5 12 4.5 4.5L19 7" />,
    target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.2" /><path d="M12 2v2m10 8h-2M12 22v-2M2 12h2" /></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
    chevron: <path d="m7 10 5 5 5-5" />,
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name] || icons.sparkles}</svg>
}

function IconButton({ label, icon, onClick, pressed, className = '' }) {
  return <button className={`manual-icon-button ${className}`.trim()} type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}><Icon name={icon} /></button>
}

function DownloadButton({ compact = false }) {
  return <a className={`manual-download${compact ? ' is-compact' : ''}`} href={MANUAL_PDF_PATH} download="Auron_FIN_CRM_User_Guide.pdf">
    <Icon name="download" size={compact ? 15 : 17} />
    <span>{compact ? manualCopy.downloadShort : manualCopy.download}</span>
  </a>
}

function AnimatedPageCount() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduceMotion ? manualCopy.pageCountTarget : 0)
  useEffect(() => {
    if (reduceMotion) return undefined
    let frame = 0
    const start = performance.now()
    const duration = 850
    const update = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * manualCopy.pageCountTarget))
      if (progress < 1) frame = window.requestAnimationFrame(update)
    }
    frame = window.requestAnimationFrame(update)
    return () => window.cancelAnimationFrame(frame)
  }, [reduceMotion])
  return <span aria-label={manualCopy.pageCount}>{count} {manualCopy.pageCountSuffix}</span>
}

function updateSpotlight(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--spot-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`)
  event.currentTarget.style.setProperty('--spot-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`)
}

function FlowDiagram({ flow }) {
  if (!flow?.nodes?.length) return null
  return <section className="manual-flow-card" aria-label={flow.title}>
    <h3>{flow.title}</h3>
    <div className="manual-flow">
      <svg className="manual-flow-line" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M12 0v1000" pathLength="1" /></svg>
      <ol>{flow.nodes.map((node, index) => <li key={`${node}-${index}`} style={{ '--flow-delay': `${index * 70}ms` }}>
        <span className="manual-flow-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="manual-flow-copy"><strong>{node}</strong></span>
        {index < flow.nodes.length - 1 && <Icon className="manual-flow-arrow" name="chevron" size={15} />}
      </li>)}</ol>
    </div>
  </section>
}

function Callout({ item }) {
  if (!item) return null
  const icon = item.type === 'tip' ? 'tip' : item.type === 'important' ? 'warning' : item.type === 'warning' ? 'warning' : 'info'
  const label = item.type === 'tip' ? manualCopy.tip : item.type === 'important' ? manualCopy.important : item.type === 'warning' ? manualCopy.warning : manualCopy.note
  return <aside className={`manual-callout is-${item.type}`} aria-label={`${label}: ${item.title}`}>
    <Icon name={icon} size={19} />
    <div><span>{label}</span><strong>{item.title}</strong><p>{item.body}</p></div>
  </aside>
}

function RequirementsGrid({ items }) {
  if (!items?.length) return null
  return <div className="manual-requirements-grid">
    {items.map((item) => <article className="manual-requirement-card" key={item.title} onPointerMove={updateSpotlight}>
      <span className="manual-requirement-icon"><Icon name={item.icon} size={19} /></span>
      <div><h3>{item.title}</h3><p>{item.body}</p></div>
    </article>)}
  </div>
}

function Playbooks({ playbooks }) {
  if (!playbooks?.length) return null
  return <div className="manual-playbooks">
    {playbooks.map((guide) => <article className="manual-playbook" key={guide.title}>
      <h3>{guide.title}</h3><p>{guide.intro}</p>
      <ol>{guide.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
    </article>)}
  </div>
}

function RolesGrid({ roles }) {
  const [selectedRole, setSelectedRole] = useState(manualCopy.filterAllRoles)
  if (!roles?.length) return null
  const roleOptions = [manualCopy.filterAllRoles, ...roles.map((role) => role.name)]
  const visibleRoles = selectedRole === manualCopy.filterAllRoles ? roles : roles.filter((role) => role.name === selectedRole)
  return <div className="manual-roles-block">
    <div className="manual-filter-chips" role="group" aria-label={manualCopy.filterAllRoles}>
      {roleOptions.map((role) => <button type="button" key={role} className={selectedRole === role ? 'is-selected' : ''} aria-pressed={selectedRole === role} onClick={() => setSelectedRole(role)}>{role}</button>)}
    </div>
    <div className="manual-role-grid">{visibleRoles.map((role, index) => <article className="manual-role-card" key={role.name} style={{ '--flow-delay': `${index * 45}ms` }} onPointerMove={updateSpotlight}>
      <span><Icon name={role.icon} /></span><h3>{role.name}</h3><p>{role.scope}</p>
    </article>)}</div>
  </div>
}

function Troubleshooting({ items }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(manualCopy.filterAllSymptoms)
  const categories = [manualCopy.filterAllSymptoms, ...new Set(items.map((item) => item.category))]
  const normalized = query.trim().toLowerCase()
  const visibleItems = items.filter((item) => {
    const matchesCategory = category === manualCopy.filterAllSymptoms || item.category === category
    const matchesQuery = !normalized || `${item.symptom} ${item.resolution} ${item.category}`.toLowerCase().includes(normalized)
    return matchesCategory && matchesQuery
  })
  return <div className="manual-troubleshooting">
    <label className="manual-trouble-search"><span>{manualCopy.filterSearch}</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={manualCopy.filterSearchPlaceholder} /></label>
    <div className="manual-filter-chips" role="group" aria-label={manualCopy.filterAllSymptoms}>{categories.map((item) => <button type="button" key={item} className={category === item ? 'is-selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    {visibleItems.length ? <div className="manual-trouble-list">{visibleItems.map((item) => <details key={item.symptom} className="manual-accordion">
      <summary><span className="manual-symptom-chip">{item.category}</span><strong>{item.symptom}</strong><Icon name="chevron" size={16} /></summary>
      <p>{item.resolution}</p>
    </details>)}</div> : <p className="manual-empty-state">{manualCopy.noResults}</p>}
  </div>
}

function FAQ({ items }) {
  return <div className="manual-faq-list">{items.map((item) => <details className="manual-accordion" key={item.question}>
    <summary><strong>{item.question}</strong><Icon name="chevron" size={16} /></summary><p>{item.answer}</p>
  </details>)}</div>
}

function SupportCards({ section }) {
  return <div className="manual-support-content">
    <div className="manual-contact-grid">{section.contacts.map((contact) => <a className="manual-contact-card" key={contact.label} href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
      <span><Icon name={contact.icon} /></span><div><small>{contact.label}</small><strong>{contact.value}</strong></div><Icon className="manual-contact-arrow" name="external" size={15} />
    </a>)}</div>
    <section className="manual-checklist-card">
      <h3>{manualCopy.supportCopy}</h3>
      <ul>{section.checklist.map((item) => <li key={item}><Icon name="check" size={17} />{item}</li>)}</ul>
      <Callout item={{ type: 'warning', title: 'Keep secrets private', body: 'Never include a password, card number, secret key, access token or active registration/reset link.' }} />
    </section>
  </div>
}

function ManualExtras({ section }) {
  return <>
    {section.requirements && <><h3 className="manual-subheading">System requirements</h3><RequirementsGrid items={section.requirements} /></>}
    {section.playbooks && <Playbooks playbooks={section.playbooks} />}
    {section.flow && <FlowDiagram flow={section.flow} />}
    {section.roles && <RolesGrid roles={section.roles} />}
    {section.troubleshooting && <Troubleshooting items={section.troubleshooting} />}
    {section.faq && <FAQ items={section.faq} />}
    {section.contacts && <SupportCards section={section} />}
    {section.callouts?.map((item) => <Callout key={`${item.title}-${item.type}`} item={item} />)}
  </>
}

function DeviceFrame({ mode, step, section, failedImages, onImageError, onSelectScreenshot, debugEnabled }) {
  const screenshotKey = step?.screenshot
  const screenshot = screenshotKey ? manualScreenshots[screenshotKey] : null
  const source = screenshot?.[mode] || null
  const imageId = `${mode}:${screenshotKey || section.id}`
  if (!source || failedImages.has(imageId)) return null

  const sectionScreenshots = [...new Set(section.steps
    .map((item) => item.screenshot)
    .filter((key) => manualScreenshots[key]?.[mode] && !failedImages.has(`${mode}:${key}`)))]
  const hotspot = step?.hotspot?.[mode]
  const debugHotspots = debugEnabled ? section.steps.filter((item) => item.screenshot === screenshotKey && item.hotspot?.[mode]) : []
  const image = <img
    key={imageId}
    className="manual-screen-image"
    src={source}
    alt={screenshot.alt}
    loading="lazy"
    decoding="async"
    width={mode === 'desktop' ? 1858 : 268}
    height={mode === 'desktop' ? 980 : 560}
    onError={() => onImageError(imageId)}
    style={hotspot ? {
      transformOrigin: `${hotspot.x + hotspot.w / 2}% ${hotspot.y + hotspot.h / 2}%`,
      transform: `scale(1.035) translate(${(50 - hotspot.x - hotspot.w / 2) * 0.08}px, ${(50 - hotspot.y - hotspot.h / 2) * 0.08}px)`,
    } : undefined}
  />

  const screen = <div className={`manual-device-screen is-${mode}`}>
    {image}
    {debugEnabled ? debugHotspots.map((item, index) => {
      const marker = item.hotspot[mode]
      return <span key={item.id} className={`manual-hotspot is-debug${item.id === step?.id ? ' is-current' : ''}`} style={{ left: `${marker.x}%`, top: `${marker.y}%`, width: `${marker.w}%`, height: `${marker.h}%` }}><b>{String(index + 1)}</b></span>
    }) : hotspot && <span className="manual-hotspot" style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, width: `${hotspot.w}%`, height: `${hotspot.h}%` }} />}
  </div>
  const browserAddress = screenshot?.pageTitle ? `app.auronfincrm.com/${screenshot.pageTitle.toLowerCase().replaceAll(' ', '-')}` : 'app.auronfincrm.com/workspace'

  return <figure className={`manual-device-figure is-${mode}`}>
    {mode === 'desktop' ? <div className="manual-laptop">
      <div className="manual-browser-chrome"><span className="manual-window-dots"><i /><i /><i /></span><span className="manual-browser-address">{browserAddress}</span><span className="manual-browser-lock" aria-hidden="true">⌑</span></div>
      {screen}
      <span className="manual-laptop-base" aria-hidden="true" />
    </div> : <div className="manual-phone">
      <span className="manual-phone-button manual-phone-button-volume" aria-hidden="true" /><span className="manual-phone-button manual-phone-button-power" aria-hidden="true" />
      <div className="manual-phone-screen">
        <div className="manual-android-statusbar" aria-hidden="true"><span>9:41</span><span className="manual-android-camera" /><svg viewBox="0 0 38 14" fill="none"><path d="M2 12V9m5 3V6m5 6V3"/><path d="M16 5.5a6 6 0 0 1 8.5 0M18.5 8a2.5 2.5 0 0 1 3.5 0"/><rect x="28" y="3" width="8" height="9" rx="2"/><path d="M31 1.5h2"/><path d="M30.5 5.5h3v4h-3z" fill="currentColor" stroke="none"/></svg></div>
        {screen}
        <div className="manual-android-navigation" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m10 3-5 5 5 5"/></svg><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4.5"/></svg><svg viewBox="0 0 16 16"><rect x="3.5" y="3.5" width="9" height="9" rx="1.5"/></svg></div>
      </div>
    </div>}
    <figcaption className="manual-frame-caption" aria-live="polite">
      <span>{screenshot.pageTitle}</span>
      <strong>{step?.caption || step?.title}</strong>
    </figcaption>
    {sectionScreenshots.length > 1 && <div className="manual-frame-dots" role="group" aria-label={manualCopy.screenshotDotLabel}>
      {sectionScreenshots.map((key) => {
        const firstStep = section.steps.find((item) => item.screenshot === key)
        const selected = screenshotKey === key
        return <button type="button" key={key} className={selected ? 'is-active' : ''} aria-label={`${manualCopy.screenshotDotLabel}: ${manualScreenshots[key].pageTitle}`} aria-pressed={selected} onClick={() => onSelectScreenshot(firstStep.id)} />
      })}
    </div>}
  </figure>
}

function SectionScene({ section, activeSection, activeStep, mode, debugEnabled, onImageError, failedImages, onSelectStep, onSelectScreenshot }) {
  const currentStep = (activeSection === section.id && section.steps.find((step) => step.id === activeStep)) || section.steps[0]
  const currentImageId = `${mode}:${currentStep?.screenshot || section.id}`
  const currentHasImage = Boolean(manualScreenshots[currentStep?.screenshot]?.[mode] && !failedImages.has(currentImageId))
  const visualStep = currentHasImage ? currentStep : section.steps.find((step) => {
    const key = step.screenshot
    return manualScreenshots[key]?.[mode] && !failedImages.has(`${mode}:${key}`)
  })
  return <section id={section.id} className={`manual-scene${activeSection === section.id ? ' is-current' : ''}${visualStep ? '' : ' has-no-screenshot'}`} aria-labelledby={`${section.id}-heading`}>
    <div className="manual-scene-copy">
      <header className="manual-section-heading">
        <span>{section.number} / {section.label}</span>
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        <p>{section.intro}</p>
      </header>
      <ol className="manual-step-list">
        {section.steps.map((step, index) => <li key={step.id} id={`manual-step-${step.id}`} className={`manual-step${activeStep === step.id ? ' is-active' : ''}`} data-manual-step="true" onClick={() => onSelectStep(step.id)}>
          <span className="manual-step-number">{String(index + 1).padStart(2, '0')}</span>
          <div className="manual-step-content"><h3>{step.title}</h3><p>{step.body}</p>{step.callout && <Callout item={step.callout} />}</div>
        </li>)}
      </ol>
      <ManualExtras section={section} />
    </div>
    {visualStep && <div className="manual-scene-visual">
      <DeviceFrame mode={mode} step={visualStep} section={section} failedImages={failedImages} onImageError={onImageError} onSelectScreenshot={onSelectScreenshot} debugEnabled={debugEnabled} />
    </div>}
  </section>
}

function UserManual({ onNavigate }) {
  const { theme, toggleTheme } = useTheme()
  const rootRef = useRef(null)
  const searchRef = useRef(null)
  const contentsRef = useRef(null)
  const [modePreference, setModePreference] = useState(getSavedMode)
  const [viewportMode, setViewportMode] = useState(getViewportMode)
  const mode = modePreference === 'auto' ? viewportMode : modePreference
  const initialModeRef = useRef(mode)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(manualSections[0].id)
  const [activeStep, setActiveStep] = useState(manualSections[0].steps[0].id)
  const [progress, setProgress] = useState(0)
  const [contentsOpen, setContentsOpen] = useState(false)
  const [failedImages, setFailedImages] = useState(() => new Set())
  const [highlightSection, setHighlightSection] = useState('')
  const debugModeAvailable = new URLSearchParams(window.location.search).get('debug') === '1'
  const [debugEnabled, setDebugEnabled] = useState(debugModeAvailable)
  const normalizedQuery = query.trim().toLowerCase()

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return []
    const results = []
    manualSections.forEach((section) => {
      if (`${section.title} ${section.label} ${section.intro}`.toLowerCase().includes(normalizedQuery)) {
        results.push({ sectionId: section.id, label: section.title, excerpt: section.intro, stepId: section.steps[0]?.id })
      }
      section.steps.forEach((step) => {
        if (`${step.title} ${step.body}`.toLowerCase().includes(normalizedQuery)) {
          results.push({ sectionId: section.id, label: step.title, excerpt: step.body, stepId: step.id })
        }
      })
      ;(section.troubleshooting || []).forEach((item) => {
        if (`${item.symptom} ${item.resolution}`.toLowerCase().includes(normalizedQuery)) results.push({ sectionId: section.id, label: item.symptom, excerpt: item.resolution, stepId: section.steps[0]?.id })
      })
      ;(section.faq || []).forEach((item) => {
        if (`${item.question} ${item.answer}`.toLowerCase().includes(normalizedQuery)) results.push({ sectionId: section.id, label: item.question, excerpt: item.answer, stepId: section.steps[0]?.id })
      })
    })
    return results.slice(0, 8)
  }, [normalizedQuery])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const updateMode = (event) => setViewportMode(event.matches ? 'desktop' : 'mobile')
    mediaQuery.addEventListener?.('change', updateMode)
    return () => mediaQuery.removeEventListener?.('change', updateMode)
  }, [])

  useEffect(() => {
    if (modePreference !== 'auto') {
      try { localStorage.setItem(MANUAL_MODE_KEY, modePreference) } catch { /* The selected mode still applies for this session. */ }
    }
  }, [modePreference])

  useEffect(() => {
    const preloadMode = initialModeRef.current
    const firstImage = manualScreenshots.signin[preloadMode]
    if (!firstImage || document.head.querySelector('[data-manual-preload]')) return undefined
    const preload = document.createElement('link')
    preload.rel = 'preload'
    preload.as = 'image'
    preload.href = firstImage
    preload.dataset.manualPreload = preloadMode
    document.head.append(preload)
    return () => preload.remove()
  }, [])

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return undefined
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, .15, .35, .6] })
    const stepObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveStep(visible.target.id.replace('manual-step-', ''))
    }, { rootMargin: '-30% 0px -48% 0px', threshold: [0, .12, .35, .6] })
    root.querySelectorAll('.manual-scene').forEach((section) => sectionObserver.observe(section))
    root.querySelectorAll('[data-manual-step="true"]').forEach((step) => stepObserver.observe(step))
    return () => { sectionObserver.disconnect(); stepObserver.disconnect() }
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const root = rootRef.current
        if (!root) return
        const top = root.getBoundingClientRect().top + window.scrollY
        const length = Math.max(1, root.offsetHeight - window.innerHeight)
        setProgress(Math.min(1, Math.max(0, (window.scrollY - top) / length)))
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (!contentsOpen) return undefined
    const priorFocus = document.activeElement
    contentsRef.current?.querySelector('button')?.focus()
    const handleKeys = (event) => {
      if (event.key === 'Escape') {
        setContentsOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [...(contentsRef.current?.querySelectorAll('button, a[href]') || [])].filter((item) => !item.disabled)
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKeys)
    return () => { document.removeEventListener('keydown', handleKeys); priorFocus?.focus?.() }
  }, [contentsOpen])

  useEffect(() => {
    if (!highlightSection) return undefined
    const timeout = window.setTimeout(() => setHighlightSection(''), 1700)
    return () => window.clearTimeout(timeout)
  }, [highlightSection])

  function chooseMode(nextMode) {
    setModePreference(nextMode)
    try { localStorage.setItem(MANUAL_MODE_KEY, nextMode) } catch { /* The selected mode still applies for this session. */ }
  }

  function jumpToSection(id) {
    const section = manualSections.find((item) => item.id === id)
    if (!section) return
    setActiveSection(id)
    setActiveStep(section.steps[0]?.id || '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setContentsOpen(false)
  }

  function jumpToStep(sectionId, stepId) {
    setActiveSection(sectionId)
    setActiveStep(stepId)
    document.getElementById(`manual-step-${stepId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setSearchOpen(false)
  }

  function jumpToAudience(audience) {
    const target = manualAudienceTargets[audience]
    setHighlightSection(target)
    jumpToSection(target)
  }

  function handleImageError(imageId) {
    setFailedImages((current) => new Set(current).add(imageId))
  }

  function renderDownload() {
    return <DownloadButton />
  }

  const selectedAudience = Object.entries(manualAudienceTargets).find(([, id]) => id === highlightSection)?.[0]

  return <main className="public-info-page manual-experience" ref={rootRef}>
    <header className="manual-hero">
      <span className="manual-hero-orb manual-hero-orb-one" /><span className="manual-hero-orb manual-hero-orb-two" />
      <div className="manual-hero-main">
        <div className="manual-hero-mark"><img src={logoUrl} alt="" /></div>
        <span className="manual-hero-eyebrow">{manualCopy.eyebrow}</span>
        <h1>{manualCopy.title}</h1>
        <p>{manualCopy.subtitle}</p>
        <div className="manual-meta-chips"><span>{manualCopy.version}</span><span>{manualCopy.updated}</span><span><AnimatedPageCount /></span></div>
        <div className="manual-hero-actions">
          {renderDownload()}
          <a className="manual-open-pdf" href={MANUAL_PDF_PATH} target="_blank" rel="noopener"> <Icon name="external" size={16} />{manualCopy.openPdf}</a>
        </div>
      </div>
      <div className="manual-hero-card" aria-hidden="true"><div className="manual-hero-card-glow" /><span><Icon name="sparkles" size={22} /></span><strong>{manualCopy.overviewCardTitle}</strong><p>{manualCopy.overviewCardBody}</p><div className="manual-hero-card-path"><i /><i /><i /><i /></div></div>
    </header>

    <div className="manual-sticky-header">
      <div className="manual-progress" role="progressbar" aria-label={manualCopy.readingProgress} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}><span style={{ transform: `scaleX(${progress})` }} /></div>
      <div className="manual-toolbar">
        <button className="manual-toolbar-brand" type="button" onClick={() => onNavigate('home')} aria-label={manualCopy.brand}>
          <img src={logoUrl} alt="" /><span><strong>{manualCopy.brandAuron}</strong> {manualCopy.brandSuffix}</span>
        </button>
        <div className="manual-search-wrap">
          <label className="manual-search-control">
            <Icon name="search" size={17} />
            <span className="manual-sr-only">{manualCopy.searchLabel}</span>
            <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setSearchOpen(true)} onKeyDown={(event) => { if (event.key === 'Enter' && searchResults[0]) jumpToStep(searchResults[0].sectionId, searchResults[0].stepId) }} placeholder={manualCopy.searchPlaceholder} aria-label={manualCopy.searchLabel} aria-expanded={searchOpen && Boolean(query)} aria-controls="manual-search-results" />
            <kbd>{manualCopy.searchShortcut}</kbd>
          </label>
          {searchOpen && normalizedQuery && <div id="manual-search-results" className="manual-search-results" role="listbox" aria-label={manualCopy.searchLabel}>
            {searchResults.length ? searchResults.map((result, index) => <button role="option" aria-selected="false" type="button" key={`${result.sectionId}-${result.stepId}-${index}`} onClick={() => jumpToStep(result.sectionId, result.stepId)}>
              <span>{result.label}</span><small>{result.excerpt}</small><b>{manualCopy.searchOpen}<Icon name="arrow" size={14} /></b>
            </button>) : <p role="status">{manualCopy.searchNoResults}</p>}
          </div>}
        </div>
        <div className="manual-device-toggle" role="group" aria-label={`${manualCopy.desktop} / ${manualCopy.mobile}`}>
          <span className={`manual-toggle-thumb${mode === 'mobile' ? ' is-mobile' : ''}`} />
          <button type="button" aria-pressed={mode === 'desktop'} onClick={() => chooseMode('desktop')}>{manualCopy.desktop}</button>
          <button type="button" aria-pressed={mode === 'mobile'} onClick={() => chooseMode('mobile')}>{manualCopy.mobile}</button>
        </div>
        <DownloadButton compact />
        {debugModeAvailable && <IconButton label={debugEnabled ? manualCopy.hideHotspots : manualCopy.showHotspots} icon="target" onClick={() => setDebugEnabled((enabled) => !enabled)} pressed={debugEnabled} className="manual-debug-toggle" />}
        <IconButton label={theme === 'dark' ? manualCopy.themeDark : manualCopy.themeLight} icon={theme === 'dark' ? 'sun' : 'moon'} onClick={toggleTheme} pressed={theme === 'dark'} className="manual-theme-toggle" />
      </div>
    </div>

    <div className="manual-audience-bar">
      <span>{manualCopy.audienceLabel}</span>
      <div>{manualCopy.audiences.map((audience) => <button type="button" key={audience} className={selectedAudience === audience ? 'is-active' : ''} onClick={() => jumpToAudience(audience)}>{audience}</button>)}</div>
    </div>

    <div className="manual-reading-layout">
      <aside className="manual-toc-desktop" aria-label={manualCopy.tocLabel}>
        <span>{manualCopy.tocLabel}</span>
        <nav>{manualSections.map((section) => <button type="button" key={section.id} className={activeSection === section.id ? 'is-active' : ''} aria-current={activeSection === section.id ? 'location' : undefined} onClick={() => jumpToSection(section.id)}>
          <i>{section.number}</i><span>{section.title}</span>
        </button>)}</nav>
      </aside>
      <div className="manual-scenes">
        {manualSections.map((section) => <div key={section.id} className={highlightSection === section.id ? 'manual-audience-highlight' : ''}>
          <SectionScene section={section} activeSection={activeSection} activeStep={activeStep} mode={mode} debugEnabled={debugEnabled} failedImages={failedImages} onImageError={handleImageError} onSelectStep={(stepId) => jumpToStep(section.id, stepId)} onSelectScreenshot={(stepId) => jumpToStep(section.id, stepId)} />
        </div>)}
        <section className="manual-quick-navigation" aria-labelledby="manual-quick-navigation-heading">
          <span>{manualCopy.quickNavigationTitle}</span><h2 id="manual-quick-navigation-heading">{manualCopy.quickNavigationTitle}</h2>
          <div className="manual-quick-table-wrap"><table><thead><tr><th>{manualCopy.quickNavigationTo}</th><th>{manualCopy.quickNavigationOpen}</th></tr></thead><tbody>{manualQuickNavigation.map(([task, destination, sectionId]) => <tr key={task}><td>{task}</td><td><button type="button" onClick={() => jumpToSection(sectionId)}>{destination}<Icon name="arrow" size={14} /></button></td></tr>)}</tbody></table></div>
        </section>
        <section className="manual-final-download">
          <div><span>{manualCopy.supportLabel}</span><h2>{manualCopy.finalDownloadHeading}</h2><p>{manualCopy.finalDownloadCopy}</p></div>
          <div className="manual-final-actions">{renderDownload()}<a href={MANUAL_PDF_PATH} target="_blank" rel="noopener">{manualCopy.openPdf}<Icon name="external" size={15} /></a></div>
        </section>
      </div>
    </div>

    <button type="button" className="manual-contents-fab" aria-expanded={contentsOpen} aria-controls="manual-contents-sheet" onClick={() => setContentsOpen(true)}><Icon name="menu" size={17} />{manualCopy.contents}</button>
    {contentsOpen && <div className="manual-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setContentsOpen(false) }}>
      <nav id="manual-contents-sheet" className="manual-contents-sheet" ref={contentsRef} role="dialog" aria-modal="true" aria-label={manualCopy.contentsTitle}>
        <header><div><span>{manualCopy.tocLabel}</span><strong>{manualCopy.contentsTitle}</strong></div><IconButton label={manualCopy.closeContents} icon="close" onClick={() => setContentsOpen(false)} /></header>
        <div className="manual-sheet-links">{manualSections.map((section) => <button type="button" key={section.id} aria-current={activeSection === section.id ? 'location' : undefined} onClick={() => jumpToSection(section.id)}><i>{section.number}</i>{section.title}</button>)}</div>
        <DownloadButton compact />
      </nav>
    </div>}
  </main>
}

export default UserManual
