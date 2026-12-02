import { useRef, useState } from 'react'
import { API_ROOT, readApiResponse } from '../api'
import SuccessModal from './SuccessModal'
import './DemoRequestForm.css'

const initialForm = {
  organization_name: '', legal_name: '', website: '', first_name: '', last_name: '',
  username: '', email: '', phone: '', org_email: '', org_phone: '', city: '', state: '',
  timezone: 'Asia/Kolkata', currency: 'INR', fax: '',
}

const maxLengths = {
  organization_name: 200, legal_name: 255, first_name: 150, last_name: 150,
  username: 150, email: 254, phone: 30, org_email: 254, org_phone: 30,
  website: 200, city: 100, state: 100,
}

const steps = [
  { title: 'Organization', fields: [
    ['organization_name', 'Organization name', 'text', true],
    ['legal_name', 'Legal name', 'text', false],
    ['website', 'Organization website', 'url', false],
  ] },
  { title: 'Admin contact', fields: [
    ['first_name', 'Admin first name', 'text', true],
    ['last_name', 'Admin last name', 'text', false],
    ['username', 'Preferred username', 'text', true],
    ['email', 'Admin email', 'email', true],
    ['phone', 'Your phone number', 'tel', true],
    ['org_email', 'Organization email', 'email', false],
    ['org_phone', 'Organization phone', 'tel', false],
  ] },
  { title: 'Location & preferences', fields: [
    ['city', 'City', 'text', false],
    ['state', 'State', 'text', false],
  ] },
]

function firstError(data) {
  if (data?.detail) return data.detail
  const [, errors] = Object.entries(data || {})[0] || []
  return Array.isArray(errors) ? errors[0] : errors || 'Please check your details and try again.'
}

function autoComplete(name) {
  if (name === 'email' || name === 'org_email') return 'email'
  if (name === 'phone' || name === 'org_phone') return 'tel'
  if (name === 'username') return 'username'
  if (name === 'first_name') return 'given-name'
  if (name === 'last_name') return 'family-name'
  if (name === 'organization_name') return 'organization'
  return undefined
}

export default function DemoRequestForm() {
  const [form, setForm] = useState(initialForm)
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const formRef = useRef(null)

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setError('')
  }

  function nextStep() {
    const formElement = formRef.current
    const requiredFields = formElement?.querySelectorAll('[data-demo-step="current"] input[required]') || []
    const invalid = Array.from(requiredFields).find((input) => !input.checkValidity())
    if (invalid) {
      invalid.reportValidity()
      return
    }
    setStep((current) => Math.min(current + 1, steps.length - 1))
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
      setSuccess(data.detail || 'Our team will contact you soon.')
      setForm(initialForm)
      setStep(0)
    } catch (exception) {
      setError(exception.message)
    } finally {
      setBusy(false)
    }
  }

  const currentFields = steps[step].fields

  return <main className="demo-page">
    <section className="landing-demo-section" id="demo-request" aria-labelledby="demo-request-title">
      <div className="landing-demo-copy">
        <span className="landing-demo-pill"><i /> FREE · NO PAYMENT REQUIRED</span>
        <p className="landing-eyebrow">TRY AURON FIN CRM</p>
        <h1 id="demo-request-title">See how your team can work in one clear space.</h1>
        <p className="landing-demo-description">Request a personal demo workspace. Our team will review your details and contact you to help activate it.</p>
        <div className="landing-demo-includes" aria-label="What’s included in a demo">
          <article><span>01</span><div><strong>Two staff accounts</strong><small>Invite up to two people from your team.</small></div></article>
          <article><span>02</span><div><strong>Two lead records</strong><small>Try the lead workflow with a small sample.</small></div></article>
          <article><span>03</span><div><strong>50 AI tokens each day</strong><small>Explore the AI assistant during your demo.</small></div></article>
        </div>
        <p className="landing-demo-duration">Demo access lasts 14 days after our team activates your workspace.</p>
        <div className="demo-trust"><span>✓ No payment details</span><span>✓ INR ready</span><span>✓ India Standard Time</span></div>
      </div>

      <div className="landing-demo-form-card">
        <div className="landing-demo-form-heading"><span>DEMO REQUEST</span><h2>Your organization details</h2><p>Share your work and contact information. We’ll take it from there.</p></div>
        <form ref={formRef} className="landing-demo-form" onSubmit={submit}>
          <div className="demo-progress" role="list" aria-label="Demo request steps">{steps.map((item,index)=><div className={`demo-progress-step${step===index?' active':''}${step>index?' complete':''}`} role="listitem" aria-current={step===index?'step':undefined} key={item.title}><span>{step>index?'✓':index+1}</span>{item.title}</div>)}</div>
          <div className="demo-progress-bar" aria-hidden="true"><i style={{width:`${((step+1)/steps.length)*100}%`}} /></div>
          <div className="landing-demo-fields" data-demo-step="current" aria-live="polite">
            {currentFields.map(([name,label,type,required])=><label key={name} className={['organization_name','legal_name','website','username','org_email','org_phone'].includes(name)?'demo-field-wide':''}>
              {label}{!required&&<small>Optional</small>}
              <input type={type} required={required} maxLength={maxLengths[name]} autoComplete={autoComplete(name)} value={form[name]} onChange={(event)=>update(name,event.target.value)} placeholder={name==='website'?'https://example.com':''}/>
            </label>)}
            {step===2&&<>
              <label>Timezone<select value={form.timezone} onChange={(event)=>update('timezone',event.target.value)}><option value="Asia/Kolkata">India Standard Time (Asia/Kolkata)</option><option value="UTC">UTC</option><option value="Asia/Dubai">Gulf Standard Time (Asia/Dubai)</option><option value="America/New_York">Eastern Time (America/New_York)</option><option value="Europe/London">United Kingdom (Europe/London)</option></select></label>
              <label>Currency<select value={form.currency} onChange={(event)=>update('currency',event.target.value)}><option value="INR">INR — Indian Rupee</option><option value="USD">USD — US Dollar</option><option value="AED">AED — UAE Dirham</option><option value="GBP">GBP — British Pound</option></select></label>
            </>}
            <label aria-hidden="true" className="demo-request-honeypot">Fax<input tabIndex={-1} autoComplete="off" value={form.fax} onChange={(event)=>update('fax',event.target.value)}/></label>
          </div>
          {error&&<p className="demo-request-error" role="alert"><span>!</span>{error}</p>}
          <div className="demo-step-actions">
            {step>0&&<button type="button" onClick={()=>setStep((current)=>current-1)} disabled={busy}>← Back</button>}
            {step<steps.length-1?<button type="button" className="next-step" onClick={nextStep}>Continue <span>→</span></button>:<button type="submit" disabled={busy}>{busy&&<i className="btn-spinner" aria-hidden="true" />}{busy?'Sending request…':'Request my free demo'} <span>{busy?'':'↗'}</span></button>}
          </div>
          <p className="landing-demo-privacy">No payment required. Your information is used to review and activate your requested demo workspace.</p>
        </form>
        <SuccessModal
          open={Boolean(success)}
          title="Message sent!"
          message={success || 'Our team will contact you soon.'}
          onClose={() => setSuccess('')}
        />
      </div>
    </section>
  </main>
}
