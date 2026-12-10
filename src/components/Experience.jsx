import useScrollReveal from '../hooks/useScrollReveal'
import hl from '../utils/hl'
import './Experience.css'

const jobs = [
  {
    period: 'Aug 2026 – Jan 2027',
    duration: '6 mos',
    location: 'Cyberjaya, Selangor',
    mode: 'On-site',
    logo: '/images/mechanikos.png',
    title: 'Software Engineer Intern',
    company: 'Mechanikos Sdn. Bhd.',
    url: 'https://mechanikos.com/',
    type: 'Internship',
    current: true,
    impact: [
      { k: '2', v: 'Nationwide gov platforms' },
      { k: '4-layer', v: 'RBAC: menu, route, API, data' },
      { k: 'UAT · PAT · FAT', v: 'Acceptance testing led' },
    ],
    summary: 'Full-stack engineer on two nationwide government platforms: KEMAS e-Hadir (KKDW) and DELIMa 3.0 (Ministry of Education).',
    points: [
      '**Own KEMAS e-Hadir MyClass features end to end** in Laravel 10, PostgreSQL, and Vue 3 with TypeScript, from requirements traceability to acceptance.',
      'Built **geofenced GPS attendance**, a **leave-approval state machine**, substitute-teacher assignment, and student health declarations with **RBAC at four layers**.',
      'Verified releases through **PHPUnit feature tests**, cross-role end-to-end testing, and **UAT, PAT, and FAT** sessions for KEMAS EduCeria M3.',
      'Contributed DELIMa 3.0 UI, SRS, and UAT; **supported the national launch** and **trained administrators across Borneo**.',
    ],
    skills: ['Laravel', 'Vue 3', 'TypeScript', 'PostgreSQL', 'Spatie RBAC', 'PHPUnit', 'Playwright'],
  },
  {
    period: '2025 – Present',
    location: 'Malaysia',
    mode: 'Remote',
    icon: 'fa-laptop-code',
    title: 'Freelance Web Developer & Systems Documentation Engineer',
    company: 'Self-employed',
    type: 'Freelance',
    summary: 'Web development for clients, delivered with handover documentation.',
    points: [
      '**Designed and documented a Greenhouse Digital Management System**: data and file structures for scalability and access control.',
      'Produced an **architecture diagram** mapping sensors, controllers, and actuators for client handover.',
    ],
    skills: ['Web Development', 'System Architecture', 'Technical Documentation'],
  },
  {
    period: 'Jul 2023 – Jan 2024',
    duration: '7 mos',
    location: 'Kuala Terengganu, Terengganu',
    mode: 'On-site',
    logo: '/images/Aptiv.webp',
    title: 'IT Coordinator (Intern)',
    company: 'Aptiv (Malaysia) Sdn Bhd',
    url: 'https://www.aptiv.com/',
    type: 'Internship',
    impact: [
      { k: 'Global', v: 'Worked with India-based IT team' },
      { k: 'Site-wide', v: 'Endpoint & network support' },
    ],
    summary: 'IT support for a manufacturing site, working alongside the India-based IT team.',
    points: [
      '**Diagnosed and resolved hardware and software faults** across a manufacturing site.',
      'Deployed antivirus to Windows endpoints **using command-line tooling**.',
      'Handled network cabling, **Windows OS deployment**, and **cloud data migration** to OneDrive and Google Drive.',
    ],
    skills: ['IT Support', 'Windows Deployment', 'Networking', 'Cloud Migration'],
  },
]

// Renders **bold** segments as <strong>.
const rich = text => text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{hl(part)}</strong> : <span key={i}>{hl(part)}</span>))

function ExpItem({ job }) {
  const ref = useScrollReveal()
  return (
    <article className="exp-item">
      <div className="exp-meta">
        <span className="exp-period">{job.period}</span>
        {job.duration && <span className="exp-duration">{job.duration}</span>}
        <span className="exp-location"><i className="fas fa-location-dot"></i> {job.location}</span>
        <span className="exp-mode">{job.mode}</span>
      </div>

      <div className="exp-node" aria-hidden="true">
        <span className={job.current ? 'exp-node-dot is-current' : 'exp-node-dot'} />
      </div>

      <div className="exp-card scroll-reveal" ref={ref}>
        <header className="exp-head">
          <div className="exp-logo">
            {job.logo
              ? <img src={job.logo} alt={`${job.company} logo`} />
              : job.icon
                ? <i className={`fas ${job.icon}`}></i>
                : <span>{job.initials}</span>}
          </div>
          <div className="exp-head-text">
            <h3>{job.title}</h3>
            <p className="exp-company">
              {job.url
                ? <a href={job.url} target="_blank" rel="noreferrer" className="exp-company-link">
                    {job.company} <i className="fas fa-arrow-up-right-from-square"></i>
                  </a>
                : job.company}
              <span className="exp-sep">·</span>
              <span className="exp-type">{job.type}</span>
              {job.current && <span className="exp-badge">Current</span>}
            </p>
          </div>
        </header>

        <p className="exp-summary">{hl(job.summary)}</p>

        {job.impact && (
          <ul className="exp-impact">
            {job.impact.map(m => (
              <li key={m.v}><strong>{m.k}</strong><span>{m.v}</span></li>
            ))}
          </ul>
        )}

        <ul className="exp-points">
          {job.points.map((p, i) => <li key={i}>{rich(p)}</li>)}
        </ul>

        <div className="exp-skills">
          {job.skills.map(s => <span key={s}>{s}</span>)}
        </div>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="aurora-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="exp-intro">
          <strong>Over a year</strong> of industry internships plus ongoing freelance work, from enterprise IT
          to shipping features on <strong>two nationwide government platforms</strong>.
        </p>
        <div className="exp-at-a-glance">
          <span><i className="fas fa-briefcase"></i> 2 internships</span>
          <span><i className="fas fa-laptop-code"></i> Freelance since 2025</span>
          <span><i className="fas fa-calendar-check"></i> Full-time from Feb 2027</span>
        </div>
        <div className="exp-timeline">
          {jobs.map((j, i) => <ExpItem key={i} job={j} />)}
        </div>
      </div>
    </section>
  )
}
