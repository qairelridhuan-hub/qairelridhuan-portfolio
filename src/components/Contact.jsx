import { useState } from 'react'
import './Contact.css'

const EMAIL = 'qayyumqairel1811@gmail.com'

const channels = [
  {
    icon: 'fab fa-linkedin-in',
    label: 'LinkedIn',
    value: 'qairel-ridhuan',
    note: 'Connect or message me',
    href: 'https://www.linkedin.com/in/qairel-ridhuan-093b09256/',
  },
  {
    icon: 'fab fa-whatsapp',
    label: 'WhatsApp',
    value: '011 6229 3464',
    note: 'Quick chat',
    href: 'https://wa.me/601162293464',
  },
  {
    icon: 'fas fa-phone',
    label: 'Phone',
    value: '011 6229 3464',
    note: 'Call me',
    href: 'tel:+601162293464',
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard blocked: the mailto link still works */ }
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="ct">
          <div className="ct-glow" aria-hidden="true" />

          <p className="ct-status">
            <span className="status-dot"></span> Available for full-time roles from February 2027
          </p>

          <h2 className="ct-heading">
            Hiring a junior engineer who <span>already ships to production?</span>
          </h2>

          <p className="ct-desc">
            I&apos;m looking for a <strong>Junior Full-Stack Software Engineer</strong> role starting
            February 2027, and I&apos;m open to freelance web and mobile projects. Let&apos;s talk.
          </p>

          <div className="ct-email">
            <a href={`mailto:${EMAIL}?subject=Opportunity%20for%20Qairel%20Qayyum`} className="ct-email-link">
              <i className="fas fa-envelope"></i>
              <span>{EMAIL}</span>
            </a>
            <button type="button" className="ct-copy" onClick={copy} aria-live="polite">
              <i className={`fas fa-${copied ? 'check' : 'copy'}`}></i>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="ct-actions">
            <a href={`mailto:${EMAIL}?subject=Opportunity%20for%20Qairel%20Qayyum`} className="btn-primary">
              <i className="fas fa-paper-plane"></i> Send an email
            </a>
            <a href="/Qairel_Qayyum_Resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">
              <i className="fas fa-file-arrow-down" style={{ marginRight: 8 }}></i> Resume
            </a>
            <a href="/Qairel_Qayyum_CV.pdf" target="_blank" rel="noreferrer" className="btn-outline">
              <i className="fas fa-file-lines" style={{ marginRight: 8 }}></i> Full CV
            </a>
          </div>

          <ul className="ct-channels">
            {channels.map(c => (
              <li key={c.label}>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="ct-channel">
                  <span className="ct-channel-icon"><i className={c.icon}></i></span>
                  <span className="ct-channel-text">
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </span>
                  <span className="ct-channel-note">{c.note} <i className="fas fa-arrow-right"></i></span>
                </a>
              </li>
            ))}
          </ul>

          <dl className="ct-facts">
            <div><dt>Role</dt><dd>Junior Full-Stack Engineer</dd></div>
            <div><dt>Start</dt><dd>February 2027</dd></div>
            <div><dt>Location</dt><dd>Kuala Terengganu, Malaysia</dd></div>
            <div><dt>Stack</dt><dd>Laravel · Vue · React Native · AWS</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
