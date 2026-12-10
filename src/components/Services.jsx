import { useEffect, useState } from 'react'
import CardSwap, { Card } from './CardSwap'
import Threads from './Threads'
import './Services.css'

const services = [
  {
    number: '01',
    title: 'Full-Stack Web Apps',
    desc: 'Role-based business systems built on Laravel, PostgreSQL, and Vue 3 with TypeScript: dashboards, approval workflows, and secure APIs.',
    tags: ['Laravel', 'Vue 3', 'TypeScript', 'PostgreSQL', 'RBAC'],
    icon: 'fas fa-layer-group',
  },
  {
    number: '02',
    title: 'Mobile Apps',
    desc: 'Cross-platform iOS and Android apps with React Native and Expo, real-time Firebase data, GPS and camera features.',
    tags: ['React Native', 'Expo', 'Firebase', 'TypeScript'],
    icon: 'fas fa-mobile-screen',
  },
  {
    number: '03',
    title: 'Cloud & AI',
    desc: 'AI assistants grounded in your own content using Amazon Bedrock and Retrieval-Augmented Generation on AWS.',
    tags: ['AWS', 'Amazon Bedrock', 'RAG', 'Knowledge Bases'],
    icon: 'fas fa-cloud',
  },
  {
    number: '04',
    title: 'Requirements, QA & Docs',
    desc: 'SRS documents, UAT planning and execution, Playwright testing, and user manuals that take a system from build to handover.',
    tags: ['SRS', 'UAT', 'Playwright', 'User Manuals'],
    icon: 'fas fa-clipboard-check',
  },
]

export default function Services() {
  const [vw, setVw] = useState(() => (typeof window === 'undefined' ? 1200 : window.innerWidth))
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const phone = vw <= 600
  const cardW = phone ? Math.min(300, vw - 90) : 460
  const cardH = phone ? 210 : 300
  const compact = vw <= 900 // phones & tablets: static layout, no animations
  return (
    <section id="services" className="aurora-section">
      {!compact && (
        <div className="aurora-bg">
          <Threads amplitude={1} distance={0} enableMouseInteraction color={[1, 1, 1]} />
        </div>
      )}
      <div className="container">
        <div className="svc-layout">
          {/* Left — description */}
          <div className="svc-left-col">
            <p className="svc-eyebrow">Core Expertise</p>
            <h2 className="svc-heading">What I can<br />build for you</h2>
            <p className="svc-subdesc">
              The same end-to-end process I use on government platforms, available for freelance projects: requirements, build, testing, and handover documentation.
            </p>
            <ul className="svc-list">
              {services.map(s => (
                <li key={s.number} className="svc-list-item">
                  <div className="svc-list-icon"><i className={s.icon}></i></div>
                  <div className="svc-list-text">
                    <span className="svc-list-title">{s.title}</span>
                    <span className="svc-list-desc">{s.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — card stack */}
          {!compact && (
          <div className="svc-right-col">
            <CardSwap
              key={phone ? 'sm' : 'lg'}
              cardDistance={phone ? 24 : 55}
              verticalDistance={phone ? 28 : 65}
              delay={4000}
              pauseOnHover
              width={cardW}
              height={cardH}
            >
              {services.map((s, i) => (
                <Card key={i}>
                  <div className="svc-card-inner">
                    <div className="svc-card-top">
                      <span className="svc-card-num">{s.number}</span>
                      <i className={`${s.icon} svc-card-icon`}></i>
                    </div>
                    <h3 className="svc-card-title">{s.title}</h3>
                    <p className="svc-card-desc">{s.desc}</p>
                    <div className="svc-tags">
                      {s.tags.map(t => (
                        <span key={t} className="svc-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
          )}
        </div>
      </div>
    </section>
  )
}
