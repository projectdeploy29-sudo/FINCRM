import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import BrandFooter from './BrandFooter'

const navItems = [
  ['dashboard', 'Dashboard'], ['tasks', 'Send'], ['followups', 'Follow-ups'],
  ['today', 'Today'], ['pipeline', 'Pipeline'], ['reports', 'Report'], ['settings', 'Settings'],
  ['subscription', 'My subscription'], ['billing', 'Billing history'], ['plans', 'Plans'],
]
const recordItems = [
  ['managers', 'Manager'], ['team-leads', 'Team Lead'], ['departments', 'Department'], ['teams', 'Team'],
  ['employees', 'Employee'], ['customers', 'Customer'], ['leads', 'Lead'],
  ['payments', 'Payments'],
  ['hierarchy', 'Organization hierarchy'],
]

const coreIcons = {
  dashboard: 'dashboard',
  today: 'clock',
  pipeline: 'columns',
  reports: 'chart',
  settings: 'settings',
  subscription: 'gem',
  billing: 'receipt',
  plans: 'sparkles',
  followups: 'check',
  tasks: 'checklist',
}

const recordIcons = {
  managers: 'briefcase',
  'team-leads': 'users',
  departments: 'building',
  teams: 'grid',
  employees: 'contact',
  customers: 'user',
  leads: 'target',
  payments: 'wallet',
  hierarchy: 'tree',
}

const iconShapes = {
  dashboard: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  columns: <><rect x="3" y="4" width="5" height="16" rx="1.5" /><rect x="9.5" y="4" width="5" height="11" rx="1.5" /><rect x="16" y="4" width="5" height="14" rx="1.5" /></>,
  chart: <><path d="M4 19.5h16" /><path d="M6.5 16v-4M12 16V6M17.5 16v-7" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.6v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.3v-2.6h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2H15v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" /></>,
  gem: <><path d="m12 3 8.5 5-8.5 13L3.5 8 12 3Z" /><path d="m3.5 8 17 0M8.5 8 12 21M15.5 8 12 21M8 3l-4.5 5M16 3l4.5 5" /></>,
  receipt: <><path d="M6 3.5h12v17l-2.2-1.4-1.8 1.4-2-1.4-2 1.4-1.8-1.4L6 20.5v-17Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  sparkles: <><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16.5 9" /></>,
  checklist: <><path d="m4 6 1.5 1.5L8 5M11 6h9M4 12l1.5 1.5L8 11M11 12h9M4 18l1.5 1.5L8 17M11 18h9" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" /></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></>,
  contact: <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="9" r="2.5" /><path d="M8 17a4 4 0 0 1 8 0" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 14h2" /><path d="M7 5V3h10v2" /></>,
  tree: <><path d="M12 4v4M6 12V9h12v3M6 12v3M12 12v3M18 12v3M3 19h6M9 19h6M15 19h6" /><circle cx="12" cy="4" r="1.5" /><circle cx="6" cy="17" r="1.5" /><circle cx="12" cy="17" r="1.5" /><circle cx="18" cy="17" r="1.5" /></>,
}

function NavIcon({ name }) {
  return <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconShapes[name] || iconShapes.grid}</svg>
}

function ThemeGlyph({ theme }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{theme === 'dark' ? <><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></> : <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/>}</svg>
}

function SearchGlyph() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.5 4.5"/></svg>
}

function MenuGlyph() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
}

export default function AppShell({ user, modules, activeModule, dateRange, onDateRangeChange, onNavigate, onRoleChange, onSignOut, children, theme = 'light', onToggleTheme = () => {} }) {
  const recordsMenuRef = useRef(null)
  const navScrollRef = useRef(null)
  const sidebarRef = useRef(null)
  const menuToggleRef = useRef(null)
  const commandTriggerRef = useRef(null)
  const commandInputRef = useRef(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [recordsOpen, setRecordsOpen] = useState(false)
  const [activePill, setActivePill] = useState({ top: 0, height: 0 })
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [userMenuAnchor, setUserMenuAnchor] = useState('sidebar')
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')
  const [commandIndex, setCommandIndex] = useState(0)
  const roleChoices = user?.available_roles || []
  const roleLevel = user?.role?.hierarchy_level || 0
  const isLeadPortal = user?.role?.code === 'lead_portal'
  const showDateFilter = !isLeadPortal && ['pipeline', 'reports'].includes(activeModule)
  const available = new Set(modules.map((module) => module.id))
  const coreItems = navItems.filter(([id]) => {
    if (isLeadPortal) return id === 'dashboard' || id === 'settings'
    if (id === 'plans') return (user?.role?.hierarchy_level || 0) >= 90
    if (id === 'followups') return (user?.role?.hierarchy_level || 0) >= 30
    if (id === 'tasks') return roleLevel >= 30
    return id === 'pipeline' || id === 'reports' || id === 'settings' || available.has(id)
  })
  const records = isLeadPortal ? [] : recordItems.filter(([id]) => available.has(id))
  const roleLabel = user?.role?.name || (isLeadPortal ? 'Lead portal' : 'Workspace member')
  const activeLabel = [...navItems, ...recordItems].find(([id]) => id === activeModule)?.[1] || 'Workspace'
  const userName = user?.user?.username || user?.username || user?.user?.first_name || 'User'
  const initials = userName.slice(0, 1).toUpperCase()
  const roleChip = roleLevel >= 90 ? 'ADMIN' : roleLevel >= 70 ? 'TEAM' : roleLevel >= 30 ? 'STAFF' : 'LEAD'
  const quickItems = [['dashboard', 'Dashboard'], ['today', 'Today'], ['reports', 'Report'], ['settings', 'Profile']]
  const commandItems = [...coreItems, ...records].map(([id, label]) => ({ id, label }))
  const filteredCommands = commandItems.filter((item) => item.label.toLowerCase().includes(commandQuery.trim().toLowerCase()))

  function navigate(id) {
    if (window.matchMedia('(max-width: 1023px)').matches) window.scrollTo(0, 0)
    onNavigate(id)
    setMobileMenuOpen(false)
    setUserMenuOpen(false)
    setCommandOpen(false)
    setCommandQuery('')
    if (window.matchMedia('(max-width: 1023px)').matches) window.requestAnimationFrame(() => menuToggleRef.current?.focus())
  }

  function openUserMenu(anchor) {
    setUserMenuAnchor(anchor)
    setUserMenuOpen((open) => userMenuAnchor === anchor ? !open : true)
  }

  function renderUserMenu(anchor) {
    if (!userMenuOpen || userMenuAnchor !== anchor) return null
    return <div className="app-user-menu" role="menu" aria-label="Account menu">
      <div className="app-user-menu-heading"><span className="app-user-avatar">{initials}</span><span><strong>{userName}</strong><small>{roleLabel}</small></span></div>
      <button type="button" role="menuitem" onClick={() => navigate('settings')}><span aria-hidden="true">◉</span>Profile & settings</button>
      <button type="button" role="menuitem" onClick={() => { setUserMenuOpen(false); onToggleTheme() }}><ThemeGlyph theme={theme}/>{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</button>
      <button type="button" role="menuitem" className="is-danger" onClick={() => { setUserMenuOpen(false); onSignOut() }}><span aria-hidden="true">↗</span>Sign out</button>
    </div>
  }

  function renderNavItem([id, label]) {
    const active = activeModule === id
    return <button type="button" key={id} title={sidebarCollapsed ? label : undefined} aria-label={sidebarCollapsed ? label : undefined} className={`app-nav-item${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined} onClick={() => navigate(id)}>
      <span className="nav-icon" aria-hidden="true"><NavIcon name={coreIcons[id]}/></span><span className="nav-item-label">{label}</span>
    </button>
  }

  function renderSection(title, ids) {
    const items = ids.map((id) => coreItems.find((item) => item[0] === id)).filter(Boolean)
    if (!items.length) return null
    return <div className="sidebar-nav-section" key={title}>
      <div className="sidebar-section-label">{title}</div>
      {items.map(renderNavItem)}
    </div>
  }

  function updateActivePill() {
    const nav = navScrollRef.current
    const activeRecord = records.some(([id]) => id === activeModule)
    const activeItem = activeRecord && (!recordsOpen || sidebarCollapsed)
      ? recordsMenuRef.current?.querySelector('.records-nav-toggle')
      : nav?.querySelector('[aria-current="page"]')
    if (!nav || !activeItem) { setActivePill({ top: 0, height: 0 }); return }
    const navRect = nav.getBoundingClientRect()
    const activeRect = activeItem.getBoundingClientRect()
    setActivePill({ top: activeRect.top - navRect.top + nav.scrollTop, height: activeRect.height })
  }

  useLayoutEffect(() => {
    updateActivePill()
    const nav = navScrollRef.current
    if (!nav) return undefined
    window.addEventListener('resize', updateActivePill)
    return () => window.removeEventListener('resize', updateActivePill)
  }, [activeModule, recordsOpen, sidebarCollapsed, records.length])

  useEffect(() => {
    if (records.some(([id]) => id === activeModule)) setRecordsOpen(true)
  }, [activeModule])

  useEffect(() => {
    const closeMenus = (event) => {
      if (recordsMenuRef.current && !recordsMenuRef.current.contains(event.target)) setRecordsOpen(false)
      if (!event.target.closest?.('.sidebar-bottom, .topbar-user-wrap')) setUserMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeMenus)
    return () => document.removeEventListener('pointerdown', closeMenus)
  }, [])

  useEffect(() => {
    const openCommandPalette = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', openCommandPalette)
    return () => window.removeEventListener('keydown', openCommandPalette)
  }, [])

  useEffect(() => {
    if (!commandOpen && !mobileMenuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => {
      if (commandOpen) commandInputRef.current?.focus()
      else sidebarRef.current?.querySelector('button:not([disabled]), [href], select')?.focus()
    })
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (commandOpen) {
          setCommandOpen(false)
          setCommandQuery('')
          window.requestAnimationFrame(() => commandTriggerRef.current?.focus())
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false)
          window.requestAnimationFrame(() => menuToggleRef.current?.focus())
        }
        return
      }
      if (event.key !== 'Tab') return
      const container = commandOpen ? document.querySelector('.command-palette') : sidebarRef.current
      if (!container) return
      const focusable = [...container.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), [href]')].filter((item) => item.offsetParent !== null && getComputedStyle(item).visibility !== 'hidden' && !item.closest('[aria-hidden="true"]'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [commandOpen, mobileMenuOpen])

  useEffect(() => {
    const closeMobileDrawerOnDesktop = () => {
      if (!window.matchMedia('(max-width: 1023px)').matches) setMobileMenuOpen(false)
    }
    window.addEventListener('resize', closeMobileDrawerOnDesktop)
    return () => window.removeEventListener('resize', closeMobileDrawerOnDesktop)
  }, [])

  return <main className={`app-layout${mobileMenuOpen ? ' mobile-menu-open' : ''}${sidebarCollapsed ? ' is-sidebar-collapsed' : ''}`} data-theme={theme}>
    <button type="button" className="mobile-menu-backdrop" aria-label="Close menu" aria-hidden={!mobileMenuOpen} tabIndex={mobileMenuOpen ? 0 : -1} onClick={() => { setMobileMenuOpen(false); window.requestAnimationFrame(() => menuToggleRef.current?.focus()) }}/>
    <aside ref={sidebarRef} id="mobile-primary-menu" className={`app-sidebar${mobileMenuOpen ? ' is-mobile-open' : ''}`} aria-label="Workspace sidebar">
      <div className="sidebar-brand-row">
        <button type="button" className="brand-lockup" onClick={() => navigate('dashboard')} aria-label="Go to dashboard" title="Auron FIN CRM">
          <img src={logoUrl} alt=""/><span><strong>AURON</strong> FIN CRM</span>
        </button>
        <button type="button" className="sidebar-collapse-button" aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-pressed={sidebarCollapsed} onClick={() => setSidebarCollapsed((value) => !value)}>{sidebarCollapsed ? '›' : '‹'}</button>
      </div>
      <div className="mobile-drawer-heading"><span>Workspace menu</span><button type="button" aria-label="Close menu" onClick={() => { setMobileMenuOpen(false); window.requestAnimationFrame(() => menuToggleRef.current?.focus()) }}>×</button></div>
      <div className="sidebar-org-card" title={user?.organization?.name || 'Finance CRM'}><span className="sidebar-org-avatar">{(user?.organization?.name || 'F').slice(0,1).toUpperCase()}</span><span className="sidebar-org-copy"><small>WORKSPACE</small><strong>{user?.organization?.name || 'Finance CRM'}</strong><span>{roleLabel}</span></span><b className="sidebar-role-chip">{roleChip}</b></div>
      {roleChoices.length > 1 && <label className="role-picker"><span className="role-picker-label">Switch role</span><select value={user?.role?.code || ''} onChange={(event) => onRoleChange(event.target.value)}>{roleChoices.map((role) => <option key={role.code} value={role.code}>{role.name}</option>)}</select></label>}
      <div className="sidebar-nav-region">
        <nav ref={navScrollRef} aria-label="Main navigation" className="main-nav">
          <span className={`sidebar-active-pill${activePill.height ? ' is-visible' : ''}`} aria-hidden="true" style={{top:activePill.top,height:activePill.height}}/>
          <div className="sidebar-nav-section"><div className="sidebar-section-label">Workspace</div>{coreItems.filter(([id]) => id === 'dashboard').map(renderNavItem)}
          {records.length > 0 && <div ref={recordsMenuRef} className={`records-nav${records.some(([id]) => id === activeModule) ? ' has-active' : ''}${recordsOpen ? ' is-open' : ''}`}>
            <button type="button" className="records-nav-toggle" aria-expanded={recordsOpen} aria-controls="records-submenu" title={sidebarCollapsed ? 'Records' : undefined} onClick={() => { if (sidebarCollapsed) { setSidebarCollapsed(false); setRecordsOpen(true) } else setRecordsOpen((open) => !open) }}><span className="nav-icon" aria-hidden="true"><NavIcon name="grid"/></span><span className="nav-item-label">Records</span><span className="records-chevron" aria-hidden="true">⌄</span></button>
            <div className="records-nav-menu" id="records-submenu" aria-hidden={!recordsOpen} onTransitionEnd={updateActivePill}>{records.map(([id,label]) => <button type="button" key={id} className={`app-nav-item${activeModule === id ? ' active' : ''}`} aria-current={activeModule === id ? 'page' : undefined} tabIndex={recordsOpen ? 0 : -1} onClick={() => navigate(id)} title={sidebarCollapsed ? label : undefined}><span className="record-nav-icon" aria-hidden="true"><NavIcon name={recordIcons[id]}/></span><span className="nav-item-label">{label}</span></button>)}</div>
          </div>}
          {coreItems.filter(([id]) => id === 'tasks').map(renderNavItem)}</div>
          {renderSection('Work', ['followups','today','pipeline','reports'])}
          {renderSection('Account', ['settings','subscription','billing','plans'])}
        </nav>
        <span className="sidebar-scroll-fade sidebar-scroll-fade-top" aria-hidden="true"/><span className="sidebar-scroll-fade sidebar-scroll-fade-bottom" aria-hidden="true"/>
      </div>
      <div className="sidebar-bottom">
        <button type="button" className="profile-settings-button" aria-expanded={userMenuOpen && userMenuAnchor === 'sidebar'} aria-haspopup="menu" title={sidebarCollapsed ? userName : undefined} onClick={() => openUserMenu('sidebar')}><span className="profile-avatar">{initials}</span><span className="profile-copy"><strong>{userName}</strong><span>{roleLabel}</span></span><MenuGlyph/></button>
        {renderUserMenu('sidebar')}
      </div>
    </aside>
    <section className="app-content">
      <header className="workspace-topbar">
        <button ref={menuToggleRef} type="button" className="mobile-menu-toggle" aria-label="Open menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-primary-menu" onClick={() => setMobileMenuOpen(true)}><span/><span/><span/></button>
        <div className="workspace-breadcrumb"><span>Workspace</span><b aria-hidden="true">/</b><strong>{activeLabel}</strong></div>
        <button ref={commandTriggerRef} type="button" className="command-trigger" aria-label="Search pages and navigation (Control or Command plus K)" onClick={() => { setCommandQuery(''); setCommandIndex(0); setCommandOpen(true) }}><SearchGlyph/><span>Search pages</span><kbd>⌘ K</kbd></button>
        <div className="topbar-actions">
          <button type="button" className="app-icon-button topbar-theme-toggle" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={onToggleTheme}><ThemeGlyph theme={theme}/></button>
          <div className="topbar-user-wrap"><button type="button" className="topbar-user-button" aria-expanded={userMenuOpen && userMenuAnchor === 'topbar'} aria-haspopup="menu" onClick={() => openUserMenu('topbar')}><span className="profile-avatar">{initials}</span><span><strong>{userName}</strong><small>{roleLabel}</small></span><span className="topbar-user-chevron" aria-hidden="true">⌄</span></button>{renderUserMenu('topbar')}</div>
        </div>
        {showDateFilter && <div className="global-date-filter"><label htmlFor="global-date-preset">Date range</label><select id="global-date-preset" value={dateRange?.preset || 'today'} onChange={(event) => onDateRangeChange(event.target.value)}><option value="today">Today</option><option value="month">Month to date</option><option value="year">Year to date</option><option value="custom">Custom range</option></select>{dateRange?.preset === 'custom' && <><label htmlFor="global-date-start">From</label><input id="global-date-start" type="date" value={dateRange.start_date} onChange={(event) => onDateRangeChange('custom','start_date',event.target.value)}/><label htmlFor="global-date-end">To</label><input id="global-date-end" type="date" value={dateRange.end_date} min={dateRange.start_date || undefined} onChange={(event) => onDateRangeChange('custom','end_date',event.target.value)}/></>}</div>}
      </header>
      <div className="app-page-content">{children}</div>
      <BrandFooter className="app-brand-footer"/>
    </section>
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">{quickItems.map(([id,label]) => { const enabled = id === 'dashboard' || id === 'settings' || coreItems.some(([itemId]) => itemId === id); const active = id === 'settings' ? activeModule === 'settings' : activeModule === id; return <button type="button" key={id} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined} disabled={!enabled} onClick={() => navigate(id)}><NavIcon name={id === 'settings' ? 'user' : coreIcons[id]}/><span>{label}</span></button> })}</nav>
    {commandOpen && <div className="command-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setCommandOpen(false); setCommandQuery(''); commandTriggerRef.current?.focus() } }}>
      <section className="command-palette" role="dialog" aria-modal="true" aria-label="Search workspace pages">
        <div className="command-palette-search"><SearchGlyph/><input ref={commandInputRef} value={commandQuery} onChange={(event) => { setCommandQuery(event.target.value); setCommandIndex(0) }} onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && filteredCommands.length) { event.preventDefault(); setCommandIndex((index) => (index + 1) % filteredCommands.length) }
          else if (event.key === 'ArrowUp' && filteredCommands.length) { event.preventDefault(); setCommandIndex((index) => (index - 1 + filteredCommands.length) % filteredCommands.length) }
          else if (event.key === 'Enter' && filteredCommands[commandIndex]) { event.preventDefault(); navigate(filteredCommands[commandIndex].id) }
        }} placeholder="Search pages and navigation…" aria-label="Search pages and navigation"/><button type="button" aria-label="Close search" onClick={() => { setCommandOpen(false); setCommandQuery(''); commandTriggerRef.current?.focus() }}>×</button></div>
        <div className="command-palette-results" role="listbox" aria-label="Matching pages">{filteredCommands.length ? filteredCommands.map((item,index) => <button type="button" role="option" aria-selected={commandIndex===index} className={commandIndex===index?'active':''} key={item.id} onMouseEnter={() => setCommandIndex(index)} onClick={() => navigate(item.id)}><span className="nav-icon"><NavIcon name={coreIcons[item.id] || recordIcons[item.id]}/></span><span>{item.label}</span><kbd>↵</kbd></button>) : <p>No matching pages</p>}</div>
        <footer><span>Navigate</span><span><kbd>↑</kbd><kbd>↓</kbd> select</span><kbd>Esc</kbd> close</footer>
      </section>
    </div>}
  </main>
}
