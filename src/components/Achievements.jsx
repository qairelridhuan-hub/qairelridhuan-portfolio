import { useEffect, useState } from 'react'
import hl from '../utils/hl'
import './Achievements.css'

const awards = [
  {
    year: '2026',
    award: '1st Place',
    event: 'VIBE 2026 Hackathon',
    org: 'Amazon Web Services Academy × UTHM',
    summary:
      'Won with CampusSync, a multi-tenant campus AI assistant on Amazon Bedrock with Retrieval-Augmented Generation over verified university content.',
    tags: ['Amazon Bedrock', 'RAG', 'Knowledge Bases'],
    project: 'CampusSync',
    img: '/images/vibe2026.png',
  },
  {
    year: '2023',
    award: 'Gold Medal',
    event: 'Malaysia Grand Invention Expo 2023',
    org: 'International innovation exhibition · Stage 3, Tertiary',
    summary:
      'Awarded for Lifeguardian, an Arduino-based health bracelet that tracks heart rate in real time and flags abnormal BPM for elderly care.',
    tags: ['Arduino', 'IoT', 'Embedded C'],
    project: 'Smart Health Bracelet',
    img: '/images/fyp.png',
    cert: '/images/eCERT_GOLD_-_STAGE3-114 copy.pdf',
  },
]

const certifications = [
  {
    name: 'AWS Generative AI Essentials',
    issuer: 'Amazon Web Services',
    date: 'April 2026',
    file: '/images/QAIREL QAYYUM BIN MUHAMAD RIDHUAN-AWS Generative AI Essentials-30-April-2026.pdf',
  },
  {
    name: 'Gold Medal · Malaysia Grand Invention Expo 2023',
    issuer: 'DIGIT360, UiTM Start-Up Company',
    date: '2023',
    file: '/images/eCERT_GOLD_-_STAGE3-114 copy.pdf',
    icon: 'fa-medal',
  },
]

export default function Achievements() {
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!preview) return
    const onKey = e => { if (e.key === 'Escape') setPreview(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [preview])

  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title">Awards &amp; Certifications</h2>
        <p className="ach-sub">Independent recognition of the work, judged by industry and academic panels.</p>

        <div className="ach-wrap">
          <span className="ach-label">Awards</span>
          <ul className="ach-list">
            {awards.map(a => (
              <li key={a.event} className="ach-row">
                <span className="ach-year">{a.year}</span>

                <div className="ach-main">
                  <div className="ach-head">
                    <span className="ach-badge">{a.award}</span>
                    <h3 className="ach-event">{a.event}</h3>
                  </div>
                  <p className="ach-org">{a.org}</p>
                  <p className="ach-summary">{hl(a.summary)}</p>
                  <div className="ach-tags">
                    {a.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                  <div className="ach-actions">
                    <a href="#projects" className="ach-link">
                      Project: {a.project} <i className="fas fa-arrow-right"></i>
                    </a>
                    {a.cert && (
                      <a href={a.cert} target="_blank" rel="noreferrer" className="ach-link">
                        Certificate <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    )}
                  </div>
                </div>

                <button className="ach-thumb" onClick={() => setPreview(a)} aria-label={`View photo: ${a.event}`}>
                  <img src={a.img} alt="" loading="lazy" onError={e => { e.currentTarget.parentElement.style.display = 'none' }} />
                  <i className="fas fa-expand"></i>
                </button>
              </li>
            ))}
          </ul>

          <span className="ach-label">Certifications</span>
          <ul className="ach-certs">
            {certifications.map(c => (
              <li key={c.name}>
                <a href={c.file} target="_blank" rel="noreferrer" className="ach-cert">
                  <i className={`fas ${c.icon ?? 'fa-certificate'} ach-cert-icon`}></i>
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.issuer} · {c.date}</span>
                  </div>
                  <i className="fas fa-arrow-up-right-from-square ach-cert-go"></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {preview && (
        <div className="ach-lightbox" onClick={() => setPreview(null)}>
          <figure className="ach-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="ach-lightbox-close" onClick={() => setPreview(null)} aria-label="Close">✕</button>
            <img src={preview.img} alt={preview.event} />
            <figcaption>{preview.award} · {preview.event}</figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
