import { useEffect, useMemo, useState } from 'react'
import LoadingSkeleton from './LoadingSkeleton'
import './ContactInquiriesManagementPage.css'

const statusLabels = { new: 'New', contacted: 'Contacted', closed: 'Closed' }

export default function ContactInquiriesManagementPage({ api }) {
  const [inquiries, setInquiries] = useState(null)
  const [drafts, setDrafts] = useState({})
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [busyId, setBusyId] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    api.get('/subscriptions/contact-inquiries/manage/')
      .then((response) => {
        if (!active) return
        const items = response.inquiries || []
        setInquiries(items)
        setDrafts(Object.fromEntries(items.map((item) => [item.id, { status: item.status, admin_notes: item.admin_notes || '' }])))
      })
      .catch((exception) => { if (active) setError(exception.message) })
    return () => { active = false }
  }, [api])

  function updateDraft(id, field, value) {
    setDrafts((current) => ({ ...current, [id]: { ...current[id], [field]: value } }))
    setMessage('')
  }

  async function saveInquiry(id) {
    setBusyId(id)
    setError('')
    setMessage('')
    try {
      const response = await api.patch(`/subscriptions/contact-inquiries/manage/${id}/`, drafts[id])
      const updated = response.inquiry
      setInquiries((current) => current.map((item) => item.id === id ? updated : item))
      setDrafts((current) => ({ ...current, [id]: { status: updated.status, admin_notes: updated.admin_notes || '' } }))
      setMessage('Contact inquiry updated.')
    } catch (exception) {
      setError(exception.message)
    } finally {
      setBusyId('')
    }
  }

  const filtered = useMemo(() => (inquiries || []).filter((item) => {
    const query = search.trim().toLowerCase()
    const matchesQuery = !query || [item.name, item.email, item.phone, item.organization_name, item.inquiry_note].some((value) => (value || '').toLowerCase().includes(query))
    return matchesQuery && (!statusFilter || item.status === statusFilter)
  }), [inquiries, search, statusFilter])

  if (inquiries === null && !error) return <section className="page contact-inbox"><h2>Contact inbox</h2><p>Messages submitted on the public Contact us page.</p><LoadingSkeleton label="Loading contact inquiries" /></section>

  return <section className="page contact-inbox">
    <header className="contact-inbox-heading"><div><span>PLATFORM ADMINISTRATION</span><h2>Contact inbox</h2><p>Review contact messages and keep the follow-up status and notes here.</p></div><div className="contact-inbox-count"><strong>{(inquiries || []).filter((item) => item.status === 'new').length}</strong><span>new messages</span></div></header>
    {error && <p className="contact-inbox-alert is-error" role="alert">{error}</p>}
    {message && <p className="contact-inbox-alert is-success" role="status">{message}</p>}
    <div className="contact-inbox-tools"><label>Search<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, organization, email, message…" /></label><label>Status<select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="">All messages</option><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></label></div>
    <div className="contact-inbox-records">
      {filtered.map((item) => {
        const draft = drafts[item.id] || { status: item.status, admin_notes: item.admin_notes || '' }
        return <article className={`contact-inbox-record status-${item.status}`} key={item.id}>
          <header className="contact-inbox-record-heading"><div><span>{item.organization_name || 'General inquiry'}</span><h3>{item.name}</h3><p>Received {new Date(item.created_at).toLocaleString()}</p></div><span className={`contact-inbox-status ${item.status}`}>{statusLabels[item.status] || item.status}</span></header>
          <div className="contact-inbox-contact"><a href={`mailto:${item.email}`}><small>Email</small><strong>{item.email}</strong></a><a href={`tel:${item.phone.replace(/[^+\d]/g, '')}`}><small>Phone</small><strong>{item.phone}</strong></a>{item.website && <a href={item.website} target="_blank" rel="noopener noreferrer"><small>Website</small><strong>{item.website}</strong></a>}</div>
          <details className="contact-inbox-message"><summary>Read inquiry</summary><p>{item.inquiry_note}</p></details>
          <div className="contact-inbox-editor"><label>Status<select value={draft.status} onChange={(event) => updateDraft(item.id, 'status', event.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></label><label>Internal notes<textarea value={draft.admin_notes} rows="3" maxLength="5000" onChange={(event) => updateDraft(item.id, 'admin_notes', event.target.value)} placeholder="Add a private follow-up note" /></label></div>
          <footer className="contact-inbox-actions"><span>Internal notes are visible to platform administrators only.</span><button type="button" disabled={Boolean(busyId)} onClick={() => saveInquiry(item.id)}>{busyId === item.id ? 'Saving…' : 'Save changes'}</button></footer>
        </article>
      })}
      {!filtered.length && <div className="contact-inbox-empty"><span>◎</span><h3>No contact messages found</h3><p>New submissions from the public Contact us page will appear here.</p></div>}
    </div>
  </section>
}
