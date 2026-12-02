import { useMemo, useState } from 'react'
import { API_ROOT, readApiResponse } from '../api'
import SuccessModal from './SuccessModal'
import './PublicInfoPage.css'

const contactDetails = [
  { label: 'General enquiries', value: 'contact@alphaauron.com', href: 'mailto:contact@alphaauron.com' },
  { label: 'Founder & CEO · M Kishore Kumar Naik', value: 'ceo@alphaauron.com', href: 'mailto:ceo@alphaauron.com' },
  { label: 'Phone', value: '+91 63030 59843', href: 'tel:+916303059843' },
  { label: 'Website', value: 'alphaauron.com', href: 'https://alphaauron.com/' },
]
const officeAddress = '28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor, Andhra Pradesh, India.'
const corporateDetails = [
  ['CIN', 'U62099AP2026PTC124821'],
  ['GSTIN', '37ABFCA2197M1Z7'],
]

const manualSections = [
  {
    title: '1. Sign in and get your workspace ready',
    steps: [
      'Open the organization registration link from your administrator or plan purchase email. Complete the requested account and organization details, then create the workspace.',
      'For sign in, enter your username and password. If your account has more than one role, select the role you need from the workspace role menu.',
      'Use Forgot Password if needed. The guide says reset links expire after 12 hours; check spam if the email does not arrive.',
      'An organization administrator should review Settings, set up departments and teams, add staff, and check roles and permissions before entering live records.',
    ],
  },
  {
    title: '2. Work with customers and leads',
    steps: [
      'Open Records → Customers and choose Create Customer. Enter the required name, customer type, and phone number, then save.',
      'Open the customer record and use the available status or conversion action to move an eligible customer into the lead workflow. Direct lead creation from the Leads list is not available in the guide’s reviewed interface.',
      'Use Records → Leads or Pipeline to find a lead. Assign it to an active employee and provide a reason if requested. Move the lead through the available stages as work progresses.',
      'When approving a lead, enter the requested loan details. For disbursement, verify the final amount and date shown by the form.',
    ],
  },
  {
    title: '3. Send tasks and manage follow-ups',
    steps: [
      'Open Send and choose Create Task. Add a title, choose an assignee, and set a due date and time. Description, priority, customer, and lead links are optional when available.',
      'Save the task. From the task list or Today, choose Start task when work begins and Complete task when it is finished.',
      'Open Follow-ups and select Customers or Leads. Create a follow-up with its linked record, assignee, type, and scheduled time; add notes or meeting details if useful.',
      'When the follow-up is done, open it and choose Mark complete. Record the outcome so the next person can see what happened.',
    ],
  },
  {
    title: '4. Create repayment schedules and record payments',
    steps: [
      'Open Records → Payments → Repayment schedules and choose an eligible disbursed lead that does not already have a schedule.',
      'Enter the installment count, first due date, and payment type. Generate the schedule and review the installment amounts and dates.',
      'Open the Payments tab and choose Create Payment if your role permits it. Select a schedule, enter the amount and date, choose the payment method, and add a transaction reference if available.',
      'An authorized user should review a pending payment and choose Verify or Reject. Compare the displayed details with the source transaction.',
    ],
  },
  {
    title: '5. Review your work and use connected apps',
    steps: [
      'Use Dashboard, Pipeline, Today, and Report to review activity. Dashboard, Pipeline, and Report support date ranges; select a metric or chart item to inspect related records where available.',
      'For WhatsApp, the CRM prepares a message and opens WhatsApp. Review the recipient and text, then press Send in WhatsApp. The CRM does not send it silently.',
      'Meeting follow-ups can prepare an email or calendar invite. Complete the send or calendar import in your email or calendar app.',
      'Plans shows the live plan catalog. For Enterprise, submit the inquiry form; for eligible paid plans, follow the checkout and registration email steps.',
    ],
  },
  {
    title: '6. If something looks wrong',
    steps: [
      'If a menu or action is missing, confirm the selected role and ask your organization administrator to review permissions.',
      'If a list is empty, clear its search, refresh, review the date range, and confirm the record is inside your organization and role access scope.',
      'If a payment or registration email is delayed, keep the payment reference and contact support before trying checkout again.',
      'For support, include your organization, username, page, steps, date and time with timezone, exact error, and relevant record or payment reference. Never send passwords, card details, tokens, or active reset links.',
    ],
  },
]

const faqGroups = [
  {
    title: 'Accounts and access',
    questions: [
      ['Why can another user see records that I cannot?', 'Roles, teams, and permissions control record visibility. Confirm the selected workspace role, then ask your organization administrator to review access.'],
      ['Why is a module or action missing?', 'The module may not be available for your role, permission, record status, or active plan. Check the selected role and ask an administrator to review access.'],
      ['What should I do if a list is empty?', 'Clear the search, refresh the list, check any date filter, and confirm the record belongs to your organization and access scope.'],
      ['How do I reset my password?', 'Choose Forgot Password on the sign-in page and enter the username and email for the same account. Check spam or junk if the reset email is missing.'],
    ],
  },
  {
    title: 'CRM workflows',
    questions: [
      ['Can I create a lead directly from the Leads list?', 'The reviewed workflow starts with a customer record. Create or open the customer and use the conversion action when it is available.'],
      ['How do I assign a task?', 'Open Send, create a task, select an available assignee, set the due date and time, then save. The available people and related records depend on your role and organization scope.'],
      ['Does Auron FIN CRM send WhatsApp messages automatically?', 'No. The CRM prepares the message and opens WhatsApp. Review the recipient and message, then send it in WhatsApp.'],
      ['Why can’t I generate a repayment schedule?', 'Check that the lead is disbursed and does not already have a schedule. Verify the loan terms and your permissions.'],
      ['Why is a payment still pending?', 'Refresh Payments and check its schedule and transaction reference. An authorized user must verify or reject a pending payment.'],
    ],
  },
  {
    title: 'Plans, reports, and security',
    questions: [
      ['Can I import or export records in bulk?', 'The reviewed record lists do not expose bulk spreadsheet import or export controls. Use the available forms; billing receipts and meeting invites have their own download actions.'],
      ['Can I export or schedule a report?', 'A report export or scheduling control is not exposed in the reviewed interface. Browser print-to-PDF may be used when appropriate and permitted by your organization.'],
      ['Does each staff member get a separate AI allowance?', 'The usage view described in the guide is organization-level and aggregates usage across users. The allowance depends on the plan and configuration.'],
      ['Is multi-factor authentication available?', 'The reviewed customer interface does not expose MFA/2FA. Use a unique password and sign out on shared devices.'],
      ['Is a “GST test draft” an official tax invoice?', 'No. Treat it as a draft unless Alpha Auron confirms the issuer details and official invoice status.'],
    ],
  },
]

const termsSections = [
  { title: '1. About these terms', paragraphs: ['These terms apply when you visit or use Auron FIN CRM, including its public website, account registration, workspace, and related features. By creating an account or using the service, you agree to these terms. If you use the service for an organization, you confirm that you are authorized to accept them for that organization.'] },
  { title: '2. The service', paragraphs: ['Auron FIN CRM is a business software workspace for organizing customer and lead records, staff tasks, follow-ups, repayment schedules, payment records, and reporting. Available modules and actions depend on the organization, user role, permissions, and plan.', 'The CRM is an administrative software tool. It does not itself make lending decisions, promise a loan or repayment outcome, or replace independent legal, financial, tax, or professional advice.'] },
  { title: '3. Accounts and access', paragraphs: ['Keep your sign-in details private, use a strong password, and tell your organization administrator promptly if you suspect unauthorized access. You are responsible for activity through your account, except where applicable law says otherwise.', 'Organization administrators manage users, roles, permissions, and records in their workspace. Users must use only the records and actions their organization has authorized.'] },
  { title: '4. Organization records and responsibilities', paragraphs: ['Your organization remains responsible for the customer, lead, staff, and financial information it enters, including its accuracy, lawful collection, access settings, retention, and permitted use. Only enter information you are authorized to use in the service.', 'Do not upload passwords, card security codes, access tokens, or unrelated sensitive information. Follow your organization’s policies when handling customer records and communications.'] },
  { title: '5. Acceptable use', paragraphs: ['Use the service for legitimate business purposes and in accordance with applicable law. Do not attempt to bypass role permissions, access another organization’s data, interfere with service security, introduce malicious code, or use the service to send unlawful, deceptive, or unsolicited communications.'] },
  { title: '6. Plans, fees, and payments', paragraphs: ['Plan features, limits, billing cycles, and prices are shown in the live plan catalog or in an Enterprise proposal. The catalog shown at checkout controls the selected plan. Fees are due through the checkout method presented for that plan.', 'A subscription may depend on confirmed payment and completion of registration. External payment providers process payments under their own terms. Taxes and billing documents are handled as shown in the applicable checkout and billing records; a document marked as a draft is not an official tax invoice unless confirmed by the issuer.'] },
  { title: '7. External services and communications', paragraphs: ['Some actions open or prepare content for third-party services such as payment, email, WhatsApp, or calendar applications. Those providers have their own terms and privacy practices. You are responsible for reviewing prepared messages and completing the send or import action in the external application.'] },
  { title: '8. Privacy', paragraphs: ['Information handled through the service is described in the Privacy Policy. Your organization may also have separate privacy obligations for information it places in its workspace.'] },
  { title: '9. Ownership and permitted use', paragraphs: ['Auron FIN CRM, its software, visual design, and brand materials belong to their respective owners and are protected by applicable intellectual property laws. Subject to these terms and your active plan, you may use the service for your organization’s internal business operations.', 'Your organization retains its rights in its records. You grant the service provider permission to host, process, and display those records only as needed to operate, secure, and support the service and as otherwise described in the Privacy Policy.'] },
  { title: '10. Availability and changes', paragraphs: ['The service may be updated, maintained, or temporarily unavailable. We may change features or plan offerings over time. We will use reasonable efforts to keep the service useful, but continuous or error-free availability is not guaranteed.'] },
  { title: '11. Suspension and termination', paragraphs: ['An organization may stop using the service or manage a subscription through the controls made available for its plan. Access may be restricted when needed to protect the service, address misuse, comply with law, or respond to an unpaid or expired subscription, subject to applicable requirements.', 'Your organization should export or retain records it needs before access ends, using the features available to it. Retention and deletion are handled under the Privacy Policy and applicable requirements.'] },
  { title: '12. Liability and applicable law', paragraphs: ['To the extent permitted by law, the service is provided on an “as available” basis. Nothing in these terms excludes a right or remedy that cannot lawfully be excluded. Any limits on liability apply only to the extent permitted by applicable law.', 'These terms are governed by the laws of India, subject to mandatory rights and forums available under applicable law. Courts with jurisdiction over the registered office of Alpha Auron Private Limited in Andhra Pradesh may hear disputes, unless applicable law requires another forum.'] },
  { title: '13. Updates and contact', paragraphs: ['We may update these terms as the service changes. The current version and effective date should be shown on this page. For questions, use the Contact us page or the contact information published there.'] },
]

function PageHeader({ eyebrow, title, description, onNavigate }) {
  return <header className="public-info-hero">
    <span>{eyebrow}</span>
    <h1>{title}</h1>
    <p>{description}</p>
    <button type="button" onClick={() => onNavigate('home')}>← Back to home</button>
  </header>
}

function AboutContent() {
  return <div className="public-info-content">
    <section className="public-info-lede"><span>ABOUT AURON FIN CRM</span><h2>One workspace for the work behind every customer relationship.</h2><p>Auron FIN CRM is a finance-focused customer relationship workspace for organizations that need to coordinate people, customer records, and operational follow-through. It brings customer and lead information together with staff responsibilities, tasks, follow-ups, repayment schedules, payment records, and reporting.</p><p>The goal is to help teams understand where a relationship stands, who is responsible for the next action, and what work needs attention. The workspace uses organization roles and permissions so people can work within the access their organization assigns.</p></section>
    <section className="about-product-overview"><div><span>THE PRODUCT</span><h2>From first contact to ongoing account activity.</h2><p>Teams can begin with a customer record, move eligible records into the lead workflow, coordinate tasks and conversations, and review repayment and payment activity in the same system.</p></div><div className="about-product-steps">{[['01', 'Organize', 'Keep customer, lead, and staff records together.'], ['02', 'Coordinate', 'Assign tasks and schedule follow-ups with clear ownership.'], ['03', 'Track', 'Review lead progress, repayment schedules, and payment records.'], ['04', 'Understand', 'Use dashboards, pipeline views, and reports to review accessible activity.']].map(([number, title, body]) => <article key={number}><span>{number}</span><div><strong>{title}</strong><p>{body}</p></div></article>)}</div></section>
    <section className="about-parent-intro"><span>THE COMPANY BEHIND THE PRODUCT</span><h2>Alpha Auron: financial technology, software, and intelligence.</h2><p>Alpha Auron Private Limited combines software engineering, artificial intelligence, digital infrastructure, financial service connectivity, and professional ecosystems. Auron FIN CRM brings that software focus to the day-to-day work of finance and customer-facing teams. Alpha Auron is an initiative of Krish Global Ventures (The KGV Group), founded and led by M Kishore Kumar Naik.</p></section>
    <div className="public-info-card-grid about-capability-grid">
      {[
        ['FinTech', 'Build digital financial ecosystems and the platforms through which modern financial services reach people.'],
        ['Financial software', 'Engineer applications and platforms for financial operations, records, and money movement.'],
        ['Financial AI', 'Apply automation and analytics to financial work, helping people get useful information for decisions.'],
        ['Connectivity', 'Connect customers, institutions, professionals, and technology through coordinated services and partnerships.'],
      ].map(([title, description], index) => <article className="public-info-feature" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}
    </div>
    <div className="about-vision-grid"><article><span>OUR VISION</span><h3>A more intelligent financial future.</h3><p>Alpha Auron’s vision is to make financial services more accessible, efficient, secure, and meaningful through connected technology.</p></article><article><span>OUR MISSION</span><h3>Build. Intelligence. Connect.</h3><p>The company focuses on scalable financial software, responsible artificial intelligence, simpler financial operations, and connections to appropriate financial solutions.</p></article></div>
    <section className="about-values"><div><span>OUR VALUES</span><h2>How Alpha Auron approaches its work.</h2></div><div className="about-values-grid">{[
      ['Innovation', 'Explore new technology and practical ways to solve financial problems.'],
      ['Integrity', 'Work with transparency, accountability, and clear product communication.'],
      ['Intelligence', 'Use data and AI responsibly to support human judgement.'],
      ['Collaboration', 'Build value with customers, partners, and professionals.'],
      ['Excellence', 'Aim for reliable, scalable, and high-quality software.'],
      ['Growth', 'Build sustainable products, teams, and long-term partnerships.'],
    ].map(([title, body]) => <article key={title}><strong>{title}</strong><p>{body}</p></article>)}</div></section>
    <section className="public-info-parent"><div><span>LEARN MORE</span><h2>Explore Alpha Auron</h2><p>Read about the company, its capabilities, products, and work across financial technology and artificial intelligence.</p></div><a href="https://alphaauron.com/about" target="_blank" rel="noopener noreferrer">Visit Alpha Auron <span aria-hidden="true">↗</span></a></section>
  </div>
}

function ContactContent() {
  const [submitting, setSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [submissionMessage, setSubmissionMessage] = useState('')

  async function submitContactInquiry(event) {
    event.preventDefault()
    setSubmitting(true)
    setSubmissionError('')
    setSubmissionMessage('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const inquiry = Object.fromEntries(formData.entries())
    try {
      const response = await fetch(`${API_ROOT}/subscriptions/contact-inquiry/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      })
      const result = await readApiResponse(response)
      if (!response.ok) {
        const fieldError = Object.values(result || {}).flat().find((value) => typeof value === 'string')
        throw new Error(result?.detail || fieldError || 'We could not send your message. Please try again.')
      }
      form.reset()
      setSubmissionMessage(result?.detail || 'Our team will contact you soon.')
    } catch (error) {
      setSubmissionError(error.message || 'We could not send your message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return <div className="public-info-content">
    <section className="public-info-lede"><span>CONTACT AURON FIN CRM</span><h2>Connect with the team behind the product.</h2><p>Auron FIN CRM is a finance-focused customer relationship workspace from Alpha Auron Private Limited, a financial technology and artificial intelligence company. For product, partnership, or general enquiries, send us a message or use the published Alpha Auron contact channels.</p></section>
    <section className="contact-details-panel"><div><span>ALPHA AURON PRIVATE LIMITED</span><h2>Contact details</h2><p>General enquiries and company information are available through these channels.</p><address className="contact-office-address"><strong>Office address</strong>{officeAddress}</address><div className="contact-corporate-details">{corporateDetails.map(([label, value]) => <span key={label}><b>{label}</b>{value}</span>)}</div></div><div className="contact-detail-list">{contactDetails.map(({ label, value, href }) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}><span>{label}</span><strong>{value}</strong></a>)}</div></section>
    <section className="contact-form-panel">
      <header><span>WRITE TO OUR TEAM</span><h2>How can we help?</h2><p>Share a few details and our team will get back to you.</p></header>
      <form onSubmit={submitContactInquiry}>
        <div className="contact-form-honeypot" aria-hidden="true"><label>Fax<input name="fax" type="text" tabIndex="-1" autoComplete="off" /></label></div>
        <div className="contact-form-grid">
          <label>Name<input name="name" type="text" autoComplete="name" maxLength="200" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength="30" required /></label>
          <label>Organization name <span>(optional)</span><input name="organization_name" type="text" autoComplete="organization" maxLength="200" /></label>
          <label>Website <span>(optional)</span><input name="website" type="url" placeholder="https://example.com" maxLength="500" /></label>
          <label className="contact-inquiry-note">Inquiry note<textarea name="inquiry_note" rows="5" maxLength="5000" required /></label>
        </div>
        {submissionError && <p className="contact-form-message is-error" role="alert">{submissionError}</p>}
        <button className="contact-form-submit" type="submit" disabled={submitting}>
          {submitting && <i className="btn-spinner" aria-hidden="true" />}
          {submitting ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
        </button>
      </form>
      <SuccessModal
        open={Boolean(submissionMessage)}
        title="Message sent!"
        message="Our team will contact you soon."
        onClose={() => setSubmissionMessage('')}
      />
    </section>
    <a className="public-info-external-link" href="https://alphaauron.com/contact" target="_blank" rel="noopener noreferrer">Open Alpha Auron contact page <span aria-hidden="true">↗</span></a>
  </div>
}

function ManualContent() {
  return <div className="public-info-content public-manual-content">
    <p className="public-info-note"><strong>Guide summary</strong> Based on the Auron FIN CRM Customer User Guide, version 1.0. Menus and available actions vary by role, permissions, and active plan.</p>
    {manualSections.map((section, index) => <details className="manual-section" key={section.title} open={index === 0}>
      <summary><span>{String(index + 1).padStart(2, '0')}</span><strong>{section.title.replace(/^\d+\.\s*/, '')}</strong><i aria-hidden="true">+</i></summary>
      <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>
    </details>)}
  </div>
}

function FaqContent() {
  const [query, setQuery] = useState('')
  const filteredGroups = useMemo(() => faqGroups.map((group) => ({
    ...group,
    questions: group.questions.filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(query.trim().toLowerCase())),
  })).filter((group) => group.questions.length), [query])
  return <div className="public-info-content public-faq-content">
    <label className="faq-search">Search questions<input type="search" placeholder="Try “payment” or “permissions”" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    {filteredGroups.length ? filteredGroups.map((group) => <section className="faq-group" key={group.title}><h2>{group.title}</h2>{group.questions.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>)}</section>) : <p className="faq-empty">No matching answers. Try another search term or contact your organization administrator.</p>}
  </div>
}

function TermsContent() {
  return <div className="public-info-content public-terms-content">
    <p className="public-info-note"><strong>Effective date:</strong> 28 November 2026.</p>
    <p className="terms-intro">Please read these terms before using Auron FIN CRM. They describe the service, account responsibilities, plans, and how connected services work.</p>
    {termsSections.map((section) => <section className="terms-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
  </div>
}

const pageContent = {
  about: { eyebrow: 'ABOUT AURON FIN CRM', title: 'A clearer way to keep finance work moving.', description: 'A customer and finance relationship workspace for teams that need a shared view of the work ahead.', Content: AboutContent },
  contact: { eyebrow: 'CONTACT US', title: 'We’re here to help you get started.', description: 'Find out more about Auron FIN CRM and the company behind it.', Content: ContactContent },
  'user-manual': { eyebrow: 'CUSTOMER USER GUIDE', title: 'A practical guide to your workspace.', description: 'Learn the main workflows for accounts, records, tasks, follow-ups, repayments, and reports.', Content: ManualContent },
  faqs: { eyebrow: 'HELP AND ANSWERS', title: 'Frequently asked questions.', description: 'Quick answers and next steps for common CRM questions.', Content: FaqContent },
  terms: { eyebrow: 'SERVICE TERMS', title: 'Terms and conditions.', description: 'The terms for visiting and using Auron FIN CRM.', Content: TermsContent },
}

export default function PublicInfoPage({ page, onNavigate }) {
  const content = pageContent[page]
  if (!content) return null
  const { Content } = content
  return <main key={page} className={`public-info-page public-info-${page}`}>
    <PageHeader eyebrow={content.eyebrow} title={content.title} description={content.description} onNavigate={onNavigate} />
    <Content />
  </main>
}
