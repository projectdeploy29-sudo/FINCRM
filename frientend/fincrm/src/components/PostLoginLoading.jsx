import { useEffect, useState } from 'react'
import logoUrl from '../assets/logo.jpg'
import './PostLoginLoading.css'

const loadingSteps = ['Confirming your profile', 'Loading your workspace', 'Preparing your dashboard']

export default function PostLoginLoading({ user }) {
  const [activeStep, setActiveStep] = useState(0)
  const displayName = user?.user?.first_name || user?.first_name || user?.user?.username || user?.username || ''
  const organizationName = user?.organization?.name || ''

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setActiveStep(1), 330),
      window.setTimeout(() => setActiveStep(2), 680),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [])

  return <div className="post-login-loading" role="status" aria-live="polite" aria-label="Loading your Auron FIN CRM workspace">
    <div className="post-login-grid" aria-hidden="true" />
    <div className="post-login-orb post-login-orb-one" aria-hidden="true" />
    <div className="post-login-orb post-login-orb-two" aria-hidden="true" />
    <section className="post-login-card">
      <div className="post-login-brand-mark"><span /><img src={logoUrl} alt="" /></div>
      <p className="post-login-eyebrow">AURON FIN CRM · YOUR FINANCE WORKSPACE</p>
      <h1>{displayName ? `Welcome, ${displayName}` : 'Welcome back'}</h1>
      <p className="post-login-description">{organizationName ? `Getting ${organizationName} ready for you.` : 'Getting your workspace ready.'}</p>
      <div className="post-login-progress" aria-hidden="true"><span /></div>
      <ol className="post-login-steps">
        {loadingSteps.map((step, index) => <li className={index <= activeStep ? 'is-active' : ''} key={step}><span>{index < activeStep ? '✓' : index + 1}</span>{step}</li>)}
      </ol>
      <p className="post-login-powered">Powered by <strong>Alpha Auron</strong></p>
    </section>
  </div>
}
