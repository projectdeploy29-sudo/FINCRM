import { useCallback, useEffect, useState } from 'react'
import LoadingSkeleton from './LoadingSkeleton'
import './DemoRequestsManagementPage.css'

const statusLabels = { pending: 'Pending review', approved: 'Approved', rejected: 'Rejected' }

export default function DemoRequestsManagementPage({ api }) {
  const [requests, setRequests] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [busyId, setBusyId] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const reload = useCallback(async () => {
    const response = await api.get('/subscriptions/demo-requests/manage/')
    setRequests(response.requests || [])
  }, [api])

  useEffect(() => {
    let active = true
    api.get('/subscriptions/demo-requests/manage/')
      .then((response) => { if (active) setRequests(response.requests || []) })
      .catch((exception) => { if (active) setError(exception.message) })
    return () => { active = false }
  }, [api])

  async function decide(requestId, decision) {
    setBusyId(requestId)
    setError('')
    setMessage('')
    try {
      const response = await api.post(`/subscriptions/demo-requests/manage/${requestId}/`, { decision })
      await reload()
      setMessage(response.detail || (decision === 'accept' ? 'Demo approved.' : 'Demo rejected.'))
    } catch (exception) {
      setError(exception.message)
    } finally {
      setBusyId('')
    }
  }

  const filtered = (requests || []).filter((item) => {
    const query = search.trim().toLowerCase()
    const matchesQuery = !query || [item.organization_name, item.first_name, item.last_name, item.email, item.username, item.phone].some((value) => (value || '').toLowerCase().includes(query))
    return matchesQuery && (!statusFilter || item.status === statusFilter)
  })

  if (requests === null && !error) return <section className="page demo-admin"><h2>Demo requests</h2><p>Review prospects and activate their demo workspace.</p><LoadingSkeleton label="Loading demo requests" /></section>

  return <section className="page demo-admin">
    <header className="demo-admin-heading"><div><span>PLATFORM ADMINISTRATION</span><h2>Demo requests</h2><p>Review the details, contact each prospect, then approve or reject their request.</p></div><div className="demo-admin-count"><strong>{(requests || []).filter((item) => item.status === 'pending').length}</strong><span>awaiting review</span></div></header>
    {error && <p className="demo-admin-alert is-error" role="alert">{error}</p>}
    {message && <p className="demo-admin-alert is-success" role="status">{message}</p>}
    <div className="demo-admin-tools"><label className="demo-admin-search"><span>Search</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, organization, email, phone…" /></label><label className="demo-admin-filter"><span>Status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="">All requests</option><option value="pending">Pending review</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></label></div>
    <div className="demo-admin-records">
      {filtered.map((item) => {
        const fullName = [item.first_name, item.last_name].filter(Boolean).join(' ')
        return <article className={`demo-admin-record status-${item.status}`} key={item.id}>
          <header className="demo-record-heading"><div><span className="demo-record-label">{item.organization_name}</span><h3>{fullName || 'Prospective customer'}</h3><p>Requested {new Date(item.created_at).toLocaleString()}</p></div><span className={`demo-record-status ${item.status}`}>{statusLabels[item.status] || item.status}</span></header>
          <div className="demo-record-contact"><a href={`mailto:${item.email}`}><span>Email</span><strong>{item.email}</strong></a><a href={`tel:${item.phone.replace(/[^+\d]/g, '')}`}><span>Phone</span><strong>{item.phone}</strong></a><div><span>Requested username</span><strong>{item.username}</strong></div></div>
          <details className="demo-record-details"><summary>View registration details</summary><div className="demo-record-detail-grid">
            {[['Organization', item.organization_name], ['Legal name', item.legal_name], ['Website', item.website], ['Admin first name', item.first_name], ['Admin last name', item.last_name], ['Admin email', item.email], ['Admin phone', item.phone], ['Username', item.username], ['Organization email', item.org_email], ['Organization phone', item.org_phone], ['City', item.city], ['State', item.state], ['Timezone', item.timezone], ['Currency', item.currency], ['Account', item.account_user ? 'Created' : 'Not created'], ['Reviewed at', item.reviewed_at ? new Date(item.reviewed_at).toLocaleString() : 'Not reviewed']].map(([label, value]) => <span key={label}><small>{label}</small><strong>{value || '—'}</strong></span>)}
          </div></details>
          {item.status === 'pending' ? <footer className="demo-record-actions"><p>Approving creates a 14-day trial and emails the username and temporary password.</p><div><button type="button" className="demo-reject" disabled={Boolean(busyId)} onClick={() => decide(item.id, 'reject')}>{busyId === item.id ? 'Working…' : 'Reject'}</button><button type="button" className="demo-accept" disabled={Boolean(busyId)} onClick={() => decide(item.id, 'accept')}>{busyId === item.id ? 'Working…' : 'Accept & create demo'}</button></div></footer> : item.status === 'approved' ? <footer className="demo-record-completed">Demo workspace created and login details emailed{item.account_user ? ` · username ${item.username}` : ''}.</footer> : <footer className="demo-record-rejected">This demo application was rejected and closed.</footer>}
        </article>
      })}
      {!filtered.length && <div className="demo-admin-empty"><span>◎</span><h3>No demo requests found</h3><p>New requests submitted on the public home page will appear here.</p></div>}
    </div>
  </section>
}
