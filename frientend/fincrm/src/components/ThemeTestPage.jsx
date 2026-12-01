import './ThemeTestPage.css'

const tokens = [
  '--bg', '--bg-subtle', '--surface', '--surface-2', '--surface-glass', '--surface-contrast', '--surface-contrast-raised', '--overlay',
  '--text', '--text-muted', '--text-subtle', '--text-on-brand', '--text-on-contrast', '--text-inverse', '--text-disabled',
  '--border', '--border-strong', '--ring', '--brand', '--brand-solid', '--brand-coral', '--brand-amber', '--brand-gradient', '--brand-soft', '--brand-text',
  '--status-success-bg', '--status-success-solid', '--status-success-text', '--status-success-border',
  '--status-warning-bg', '--status-warning-solid', '--status-warning-text', '--status-warning-border',
  '--status-danger-bg', '--status-danger-solid', '--status-danger-text', '--status-danger-border',
  '--status-info-bg', '--status-info-solid', '--status-info-text', '--status-info-border',
  '--status-neutral-bg', '--status-neutral-text', '--status-neutral-border',
  '--table-header-bg', '--table-header-text', '--table-row-bg', '--table-row-alt', '--table-row-hover', '--table-border', '--table-sticky-bg',
  '--input-bg', '--input-border', '--input-text', '--input-disabled-bg', '--placeholder', '--scrollbar-thumb', '--scrollbar-track',
  '--shadow-sm', '--shadow-md', '--shadow-lg', '--shadow-brand', '--shadow-ink', '--table-edge-shadow',
  '--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5', '--chart-6',
  '--elevated', '--muted', '--faint', '--coral', '--amber', '--teal', '--indigo', '--shadow-soft',
  '--motion-fast', '--motion-standard', '--radius-card', '--radius-control',
  '--app-bg', '--app-surface', '--app-elevated', '--app-border', '--app-text', '--app-muted', '--app-faint',
  '--app-brand', '--app-coral', '--app-amber', '--app-success', '--app-warning', '--app-danger', '--app-info',
  '--app-gradient', '--app-shadow', '--app-shadow-float',
]

const statusExamples = [
  ['Success', 'success'], ['Warning', 'warning'], ['Danger', 'danger'], ['Info', 'info'], ['Neutral', 'neutral'],
]

function ThemeColumn({ theme }) {
  return <section className="theme-test-swatch" data-theme={theme} aria-labelledby={`theme-test-${theme}`}>
    <header className="theme-test-heading">
      <div><span className="theme-test-eyebrow">Theme specimen</span><h2 id={`theme-test-${theme}`}>{theme === 'light' ? 'Light theme' : 'Dark theme'}</h2></div>
      <span className="theme-test-badge">{theme}</span>
    </header>

    <section className="theme-test-section" aria-labelledby={`tokens-${theme}`}>
      <h3 id={`tokens-${theme}`}>Tokens</h3>
      <div className="theme-test-tokens">{tokens.map((token) => <div className="theme-test-token" key={token}>
        <span className="theme-test-token-preview" style={token.includes('shadow') ? { background: 'var(--surface)', boxShadow: `var(${token})` } : { background: `var(${token})` }} />
        <code>{token}</code>
      </div>)}</div>
    </section>

    <section className="theme-test-section" aria-labelledby={`controls-${theme}`}>
      <h3 id={`controls-${theme}`}>Buttons, inputs, tabs, and chips</h3>
      <div className="theme-test-button-row"><button type="button">Default</button><button type="button" className="is-primary">Primary action</button><button type="button" disabled>Disabled</button></div>
      <div className="theme-test-form"><label>Search example<input type="search" placeholder="Search records" /></label><label>Disabled example<input type="text" value="Read only" disabled readOnly /></label><label className="is-error">Error example<input type="email" value="invalid" readOnly aria-invalid="true" /><small>Enter a valid email address.</small></label></div>
      <div className="theme-test-tabs" role="tablist" aria-label={`${theme} tab specimen`}><button type="button" role="tab" aria-selected="false">Customers</button><button type="button" role="tab" aria-selected="true">Leads</button><button type="button" role="tab" aria-selected="false" disabled>Unavailable</button></div>
      <div className="theme-test-chips">{statusExamples.map(([label, kind]) => <span className={`theme-test-chip is-${kind}`} key={kind}>{label}</span>)}</div>
    </section>

    <section className="theme-test-section" aria-labelledby={`table-${theme}`}>
      <h3 id={`table-${theme}`}>Table</h3>
      <div className="theme-test-table-wrap"><table><thead><tr><th>Account</th><th>Stage</th><th>Owner</th><th>Next step</th></tr></thead><tbody>
        <tr><td className="is-sticky">Shree Motors</td><td><span className="theme-test-chip is-warning">New</span></td><td>Riya Shah</td><td>Verify documents</td></tr>
        <tr><td className="is-sticky">Northstar Retail</td><td><span className="theme-test-chip is-success">Approved</span></td><td>Aditya Kumar</td><td>Schedule disbursal</td></tr>
        <tr><td className="is-sticky">Priya Finance</td><td><span className="theme-test-chip is-info">Contacted</span></td><td>Meera Nair</td><td>Call tomorrow</td></tr>
      </tbody></table></div>
    </section>

    <section className="theme-test-section" aria-labelledby={`surfaces-${theme}`}>
      <h3 id={`surfaces-${theme}`}>Cards, modal, and chart</h3>
      <div className="theme-test-surface-grid">
        <article className="theme-test-card"><span className="theme-test-eyebrow">Summary card</span><h4>Workspace health</h4><strong>128 active leads</strong><p>Text and supporting copy use the semantic foreground levels.</p><button type="button" className="is-primary">View report</button></article>
        <article className="theme-test-modal" role="dialog" aria-labelledby={`modal-${theme}`}><div className="theme-test-modal-header"><span className="theme-test-eyebrow">Modal preview</span><button type="button" aria-label="Close specimen">×</button></div><h4 id={`modal-${theme}`}>Confirm changes?</h4><p>This sample checks modal surface, border, body text, and button contrast.</p><div className="theme-test-button-row"><button type="button">Cancel</button><button type="button" className="is-primary">Confirm</button></div></article>
      </div>
      <div className="theme-test-chart" role="img" aria-label="Six series chart palette specimen">{[1, 2, 3, 4, 5, 6].map((series, index) => <div className="theme-test-chart-column" key={series}><span style={{ height: `${42 + (index % 3) * 15}%`, background: `var(--chart-${series})` }} /><small>Series {series}</small></div>)}</div>
    </section>
  </section>
}

export default function ThemeTestPage() {
  return <main className="theme-test-page">
    <header className="theme-test-page-header"><span className="theme-test-eyebrow">Development only</span><h1>Theme system preview</h1><p>Compare the shared design tokens and common components in both color schemes.</p></header>
    <div className="theme-test-columns"><ThemeColumn theme="light" /><ThemeColumn theme="dark" /></div>
  </main>
}
