import { useState } from 'react'
import { API_ROOT, readApiResponse } from '../api'
import './DemoRequestForm.css'

const initialForm = {
  organization_name: '', legal_name: '', website: '', first_name: '', last_name: '',
  username: '', email: '', phone: '', org_email: '', org_phone: '', city: '', state: '',
  timezone: 'Asia/Kolkata', currency: 'INR', fax: '',
}

const fields = [
  ['organization_name', 'Organization name', 'text', true],
  ['legal_name', 'Legal name', 'text', false],
  ['first_name', 'Admin first name', 'text', true],
  ['last_name', 'Admin last name', 'text', false],
  ['username', 'Preferred username', 'text', true],
  ['email', 'Admin email', 'email', true],
  ['phone', 'Your phone number', 'tel', true],
  ['org_email', 'Organization email', 'email', false],
  ['org_phone', 'Organization phone', 'tel', false],
  ['website', 'Organization website', 'url', false],
  ['city', 'City', 'text', false],
  ['state', 'State', 'text', false],
]
const maxLengths = {
  organization_name: 200, legal_name: 255, first_name: 150, last_name: 150,
  username: 150, email: 254, phone: 30, org_email: 254, org_phone: 30,
  website: 200, city: 100, state: 100,
}

function firstError(data) {
  if (data?.detail) return data.detail
  const [, errors] = Object.entries(data || {})[0] || []
  return Array.isArray(errors) ? errors[0] : errors || 'Please check your details and try again.'
}

export default function DemoRequestForm() {
  const [form, setForm] = useState(initialForm)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch(`${API_ROOT}/subscriptions/demo-request/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await readApiResponse(response)
      if (!response.ok) throw new Error(firstError(data))
      setSuccess(data.detail || 'Our team will contact you using the details you provided to activate your demo.')
      setForm(initialForm)
    } catch (exception) {
      setError(exception.message)
    } finally {
      setBusy(false)
    }
  }

  return <section className="landing-demo-section" id="demo-request" aria-labelledby="demo-request-title">
    <div className="landing-demo-copy">
      <span className="landing-demo-pill"><i /> FREE · NO PAYMENT REQUIRED</span>
      <p className="landing-eyebrow">TRY AURON FIN CRM</p>
      <h2 id="demo-request-title">See how your team can work in one clear space.</h2>
      <p className="landing-demo-description">Request a personal demo workspace. Our team will review your details and contact you to help activate it.</p>
      <div className="landing-demo-includes" aria-label="What's included in a demo">
        <article><span>01</span><div><strong>Two staff accounts</strong><small>Invite up to two people from your team.</small></div></article>
        <article><span>02</span><div><strong>Two lead records</strong><small>Try the lead workflow with a small sample.</small></div></article>
        <article><span>03</span><div><strong>50 AI tokens each day</strong><small>Explore the AI assistant during your demo.</small></div></article>
      </div>
      <p className="landing-demo-duration">Demo access lasts 14 days after our team activates your workspace.</p>
    </div>

    <div className="landing-demo-form-card">
      <div className="landing-demo-form-heading"><span>DEMO REQUEST</span><h3>Your organization details</h3><p>Share your work and contact information. We’ll take it from there.</p></div>
      {success ? <div className="demo-request-success" role="status" aria-live="polite">
        <span aria-hidden="true">✓</span><p>Request received</p><h3>Thanks for reaching out.</h3><div>{success}</div>
      </div> : <form className="landing-demo-form" onSubmit={submit}>
        <div className="landing-demo-fields">
          {fields.map(([name, label, type, required]) => <label key={name} className={name === 'organization_name' || name === 'legal_name' || name === 'website' ? 'demo-field-wide' : ''}>
            {label}{!required && <small>Optional</small>}
            <input type={type} required={required} maxLength={maxLengths[name]} autoComplete={name === 'email' || name === 'org_email' ? 'email' : name === 'phone' || name === 'org_phone' ? 'tel' : name === 'username' ? 'username' : undefined} value={form[name]} onChange={(event) => update(name, event.target.value)} placeholder={name === 'website' ? 'https://example.com' : ''} />
          </label>)}
          <label className="demo-field-wide">Timezone<select value={form.timezone} onChange={(event) => update('timezone', event.target.value)}><option value="Asia/Kolkata">India Standard Time (Asia/Kolkata)</option><option value="UTC">UTC</option><option value="Asia/Dubai">Gulf Standard Time (Asia/Dubai)</option><option value="America/New_York">Eastern Time (America/New_York)</option><option value="Europe/London">United Kingdom (Europe/London)</option></select></label>
          <label className="demo-field-wide">Currency<select value={form.currency} onChange={(event) => update('currency', event.target.value)}><option value="INR">INR — Indian Rupee</option><option value="USD">USD — US Dollar</option><option value="AED">AED — UAE Dirham</option><option value="GBP">GBP — British Pound</option></select></label>
        </div>
        <label className="demo-request-honeypot" aria-hidden="true">Fax<input tabIndex={-1} autoComplete="off" value={form.fax} onChange={(event) => update('fax', event.target.value)} /></label>
        {error && <p className="demo-request-error" role="alert"><span aria-hidden="true">!</span>{error}</p>}
        <button className="landing-demo-submit" type="submit" disabled={busy}>{busy ? <><i /> Sending request…</> : <>Request my free demo <span aria-hidden="true">↗</span></>}</button>
        <p className="landing-demo-privacy">No payment details are collected. We’ll only use your details to follow up about this demo.</p>
      </form>}
    </div>
  </section>
}
