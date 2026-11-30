import { useId } from 'react'

export function PageHeader({ title, subtitle, eyebrow, actions, className = '', variant = 'default' }) {
  const resource = variant === 'resource'
  return <header className={`${resource ? 'resource-page-header' : 'app-page-header'} ${className}`.trim()}>
    <div className={resource ? 'resource-page-heading' : 'app-page-heading'}>
      {eyebrow && <span className="app-page-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
    {actions && <div className={resource ? 'resource-page-toolbar' : 'app-page-actions'}>{actions}</div>}
  </header>
}

export function Button({ children, variant = 'secondary', loading = false, disabled = false, className = '', ...props }) {
  return <button {...props} type={props.type || 'button'} className={`app-button is-${variant}${className ? ` ${className}` : ''}`} disabled={disabled || loading} aria-busy={loading || undefined}>
    <span>{children}</span>{loading && <i className="app-button-spinner" aria-hidden="true" />}
  </button>
}

export function StatCard({ label, children, onClick, className = '', ariaLabel }) {
  const Tag = onClick ? 'button' : 'article'
  return <Tag type={onClick ? 'button' : undefined} className={`metric-card${onClick ? ' drill-metric' : ''} ${className}`.trim()} onClick={onClick} aria-label={ariaLabel}>
    <span>{label}</span><strong>{children}</strong>
  </Tag>
}

const STATUS_TONES = {
  approved: 'positive', disbursed: 'positive', completed: 'positive', verified: 'positive', active: 'positive', paid: 'positive', converted: 'positive',
  new: 'info', contacted: 'warning', pending: 'warning', submitted: 'warning', 'under-review': 'warning', 'in-progress': 'warning', 'on-leave': 'warning', partial: 'warning', 'not-paid': 'warning',
  rejected: 'negative', overdue: 'negative', cancelled: 'negative', withdrawn: 'negative', terminated: 'negative',
}

export function StatusBadge({ children, status, tone, className = '' }) {
  const raw = status ?? children ?? ''
  const normalized = String(raw).toLowerCase().replaceAll('_', '-').replaceAll(' ', '-')
  const resolvedTone = tone || STATUS_TONES[normalized] || 'neutral'
  return <span className={`app-status-badge is-${resolvedTone}${className ? ` ${className}` : ''}`}>
    <i aria-hidden="true" />{children ?? String(status || '').replaceAll('_', ' ')}
  </span>
}

export function EmptyState({ title = 'Nothing here yet', description, icon = '—', className = '' }) {
  return <div className={`app-empty-state ${className}`.trim()}><span aria-hidden="true">{icon}</span><h3>{title}</h3>{description && <p>{description}</p>}</div>
}

export function DataTable({ children, className = '', cardClassName = '', search, onSearch, searchLabel = 'Search records', searchPlaceholder = 'Search…', count, countLabel, emptyState, showEmpty = false, footer }) {
  const inputId = useId()
  return <section className={`app-data-table ${className}`.trim()}>
    {onSearch && <div className="app-data-table-toolbar resource-list-toolbar">
      <label className="app-data-table-search resource-search" htmlFor={inputId}><span>{searchLabel}</span><input id={inputId} type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder={searchPlaceholder} /></label>
      {countLabel ?? count}
    </div>}
    <div className={`app-data-table-card ${cardClassName}`.trim()}>
      {children}
      {showEmpty && (emptyState || <EmptyState />)}
      {footer && <footer className="app-data-table-footer resource-table-footer">{footer}</footer>}
    </div>
  </section>
}

export function FormField({ id, label, required = false, helpText, children, className = '', as: Element = 'div' }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  return <Element className={`app-form-field ${className}`.trim()}>
    <label htmlFor={fieldId}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {children}
    {helpText && <small className="field-help">{helpText}</small>}
  </Element>
}
