import { useEffect, useRef, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import './ToolOrbit.css'

const tools = [
  { id: 'dashboard', label: 'Dashboard', description: 'At a glance, from sign-in to next action.', icon: 'dashboard', tone: 'crimson' },
  { id: 'records', label: 'Records', description: 'Customers, leads, teams and organization details.', icon: 'records', tone: 'coral' },
  { id: 'send', label: 'Send', description: 'Coordinate customer communication.', icon: 'send', tone: 'amber' },
  { id: 'followup', label: 'Follow-up', description: 'Plan the next conversation and keep it visible.', icon: 'clock', tone: 'indigo' },
  { id: 'today', label: 'Today', description: 'Focus on work that is due now.', icon: 'calendar', tone: 'teal' },
  { id: 'pipeline', label: 'Pipeline', description: 'Follow leads across clear stages.', icon: 'branch', tone: 'crimson' },
  { id: 'report', label: 'Report', description: 'Review activity and performance.', icon: 'chart', tone: 'coral' },
  { id: 'settings', label: 'Settings', description: 'Keep profile and workspace preferences current.', icon: 'settings', tone: 'amber' },
  { id: 'subscription', label: 'My subscription', description: 'See the plan your organization uses.', icon: 'sparkles', tone: 'indigo' },
  { id: 'billing', label: 'Billing History', description: 'Review payments and invoices.', icon: 'receipt', tone: 'teal' },
  { id: 'plans', label: 'Plans', description: 'Explore options as your team grows.', icon: 'cards', tone: 'crimson' },
]

function OrbitIcon({ name, size = 20 }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let shape
  switch (name) {
    case 'dashboard': shape = <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="10.5" width="7" height="10" rx="1.5"/><rect x="3.5" y="12.5" width="7" height="8" rx="1.5"/></>; break
    case 'records': shape = <><path d="M12 3 3.8 7.2 12 11l8.2-3.8L12 3Z"/><path d="m4 12 8 3.8 8-3.8M4 16.7l8 3.8 8-3.8"/></>; break
    case 'send': shape = <><path d="M21 3 14.5 21l-3.7-7.8L3 9.5 21 3Z"/><path d="m10.8 13.2 4.5-4.5"/></>; break
    case 'clock': shape = <><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/></>; break
    case 'calendar': shape = <><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8.5 14l2.2 2.2 4.8-4.8"/></>; break
    case 'branch': shape = <><circle cx="6" cy="5" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 5h3a4 4 0 0 1 4 4v5a4 4 0 0 0 4 4M8 5h3a4 4 0 0 1 4 4v1a4 4 0 0 0 4-3"/></>; break
    case 'chart': shape = <><path d="M4 20V11M10 20V5M16 20v-7M22 20H2"/><path d="m3 8 5-3 5 3 7-5"/></>; break
    case 'settings': shape = <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2A1.7 1.7 0 0 0 7.8 17l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 1 1 0-3.4h.2A1.7 1.7 0 0 0 5.4 6.3l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2v-.2a1.7 1.7 0 1 1 3.4 0v.2A1.7 1.7 0 0 0 17 3.9l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.4Z"/></>; break
    case 'sparkles': shape = <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z"/></>; break
    case 'receipt': shape = <><path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2v-17Z"/><path d="M9 8h6M9 12h6M9 16h3"/></>; break
    default: shape = <><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 4v5M16 4v5M7 14h4M7 17h2"/></>
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...common}>{shape}</svg>
}

export function DragonCore({ open, onToggle, pulseKey }) {
  function tilt(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    event.currentTarget.style.setProperty('--dragon-tilt-x', `${(-y * 8).toFixed(1)}deg`)
    event.currentTarget.style.setProperty('--dragon-tilt-y', `${(x * 11).toFixed(1)}deg`)
  }
  function resetTilt(event) {
    event.currentTarget.style.removeProperty('--dragon-tilt-x')
    event.currentTarget.style.removeProperty('--dragon-tilt-y')
  }
  return <button type="button" className={`dragon-core${open ? ' is-open' : ''}`} aria-label={open ? 'Collapse the 11 connected tools' : 'Explore the 11 connected tools'} aria-expanded={open} aria-controls="tool-orbit-list" onClick={onToggle} onPointerMove={tilt} onPointerLeave={resetTilt}>
    <span className="dragon-core-halo"/><span className="dragon-core-ring"/><span key={pulseKey} className="dragon-shockwave"/>
    <span className="dragon-logo-wrap"><img src={logoUrl} alt=""/><i/></span>
    <span className="dragon-core-hint">{open ? 'Tap to collapse' : 'Tap the dragon to explore 11 tools'}</span>
  </button>
}

export function OrbitNode({ tool, index, position, delay = 0, isOpen, isHighlighted, onSelect, onHover, nodeRef, onKeyDown }) {
  return <div className={`orbit-node orbit-tone-${tool.tone}${isHighlighted ? ' is-highlighted' : ''}`} style={{ '--orbit-x': `${position.x}px`, '--orbit-y': `${position.y}px`, '--orbit-index': index, '--orbit-delay': `${delay}ms` }}>
    <button ref={nodeRef} type="button" className="orbit-node-button" tabIndex={isOpen ? 0 : -1} aria-label={`${index + 1}. ${tool.label}. ${tool.description}`} aria-pressed={isHighlighted} onClick={() => onSelect(tool)} onKeyDown={(event)=>onKeyDown(event,index)} onMouseEnter={() => onHover(tool)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(tool)} onBlur={() => onHover(null)}>
      <span className="orbit-node-content"><span className="orbit-node-icon"><OrbitIcon name={tool.icon}/></span><span className="orbit-node-label">{tool.label}</span></span>
    </button>
  </div>
}

export default function ToolOrbit({ onNavigate }) {
  const stageRef = useRef(null)
  const nodeRefs = useRef([])
  const [diameter, setDiameter] = useState(680)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [pulseKey, setPulseKey] = useState(0)
  const active = hovered || selected

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    const measure = () => setDiameter(Math.round(stage.getBoundingClientRect().width))
    measure()
    if (!('ResizeObserver' in window)) {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') { setOpen(false); setSelected(null); setHovered(null) }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  function toggle() {
    setPulseKey((value) => value + 1)
    if (open) { setOpen(false); setSelected(null); setHovered(null) }
    else setOpen(true)
  }

  function selectTool(tool) {
    if (!open) setOpen(true)
    setSelected(tool)
  }

  function moveFocus(event, index) {
    const directions = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -index, End: tools.length - 1 - index }
    if (!(event.key in directions)) return
    event.preventDefault()
    const next = (index + directions[event.key] + tools.length) % tools.length
    nodeRefs.current[next]?.focus()
  }

  const compact = diameter < 560
  const center = diameter / 2
  const positions = tools.map((tool, index) => {
    const inner = compact && index < 5
    const count = compact ? (inner ? 5 : 6) : tools.length
    const ordinal = compact ? (inner ? index : index - 5) : index
    const angle = (ordinal / count) * Math.PI * 2 - Math.PI / 2 + (compact && !inner ? Math.PI / 6 : 0)
    const radius = compact ? diameter * (inner ? .19 : .405) : Math.min(diameter * .415, 282)
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, inner }
  })

  return <div className={`tool-orbit${open ? ' is-open' : ''}${active ? ' has-highlight' : ''}${compact ? ' is-compact' : ''}`}>
    <div className="orbit-ambience" aria-hidden="true"><i/><i/><i/><i/><span className="orbit-star star-a">✦</span><span className="orbit-star star-b">✧</span><span className="orbit-star star-c">·</span></div>
    <div ref={stageRef} className="orbit-stage">
      <span className="orbit-dashed-ring" aria-hidden="true"/><span className="orbit-inner-ring" aria-hidden="true"/>
      <svg className="orbit-connectors" viewBox={`0 0 ${diameter} ${diameter}`} aria-hidden="true">
        {positions.map((position,index)=><line key={tools[index].id} x1={center} y1={center} x2={center+position.x} y2={center+position.y} pathLength="1" style={{'--orbit-delay':`${index*55}ms`}}/>)}
      </svg>
      <div className="orbit-node-layer" id="tool-orbit-list" role="group" aria-label="Explore 11 connected Auron FIN CRM tools" aria-hidden={!open}>
        {tools.map((tool,index)=><OrbitNode key={tool.id} tool={tool} index={index} position={positions[index]} delay={index*58} isOpen={open} isHighlighted={active?.id===tool.id} onSelect={selectTool} onHover={setHovered} nodeRef={(node)=>{nodeRefs.current[index]=node}} onKeyDown={moveFocus}/>) }
      </div>
      <DragonCore open={open} onToggle={toggle} pulseKey={pulseKey}/>
      {active&&open&&<div className={`orbit-hover-card orbit-tone-${active.tone}`} role="tooltip"><span>{tools.findIndex((tool)=>tool.id===active.id)+1} / 11</span><strong>{active.label}</strong><p>{active.description}</p></div>}
    </div>

    <div className={`orbit-detail${selected&&open?' is-visible':''}`} aria-live="polite" aria-atomic="true">
      {selected&&open&&<><span className={`orbit-detail-icon orbit-tone-${selected.tone}`}><OrbitIcon name={selected.icon} size={22}/></span><div><small>TOOL {String(tools.findIndex((tool)=>tool.id===selected.id)+1).padStart(2,'0')} / 11</small><h3>{selected.label}</h3><p>{selected.description}</p></div><button type="button" onClick={()=>onNavigate(selected.id==='plans'?'plans':'login')}>{selected.id==='plans'?'Explore plans':'Sign in to explore'} <span aria-hidden="true">↗</span></button></>}
    </div>

    <details className="orbit-accessible-list"><summary>Browse all 11 connected tools</summary><ol>{tools.map((tool,index)=><li key={tool.id}><span>{String(index+1).padStart(2,'0')}</span><strong>{tool.label}</strong><p>{tool.description}</p></li>)}</ol></details>
  </div>
}
