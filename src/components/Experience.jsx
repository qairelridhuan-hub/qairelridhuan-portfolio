import useScrollReveal from '../hooks/useScrollReveal'
import './Experience.css'

const jobs = [
  {
    period: 'Aug 2026 – Jan 2027',
    duration: '6 mos',
    location: 'Cyberjaya, Selangor',
    mode: 'On-site',
    initials: 'M',
    title: 'Software Engineer Intern',
    company: 'Mechanikos Sdn. Bhd.',
    type: 'Internship',
    current: true,
    summary: 'Full-stack engineer on two nationwide government platforms: KEMAS e-Hadir (KKDW) and DELIMa 3.0 (Ministry of Education).',
    points: [
      'Own KEMAS e-Hadir MyClass module features end to end in Laravel 10, PostgreSQL, and Vue 3 with TypeScript, from requirements traceability to acceptance.',
      'Built geofenced GPS attendance, a leave-approval state machine, substitute-teacher assignment, and student health declarations with RBAC at four layers.',
      'Verified releases through PHPUnit feature tests, cross-role end-to-end testing, and UAT, PAT, and FAT sessions for KEMAS EduCeria M3.',
      'Contributed DELIMa 3.0 UI, SRS, and UAT; supported the national launch and trained administrators across Borneo.',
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
      'Designed and documented a Greenhouse Digital Management System: data and file structures for scalability and access control.',
      'Produced an architecture diagram mapping sensors, controllers, and actuators.',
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
    type: 'Internship',
    summary: 'IT support for a manufacturing site, working alongside the India-based IT team.',
    points: [
      'Diagnosed and resolved hardware and software faults across the site.',
      'Deployed antivirus to Windows endpoints using command-line tooling.',
      'Handled network cabling, Windows OS deployment, and cloud data migration to OneDrive and Google Drive.',
    ],
    skills: ['IT Support', 'Windows Deployment', 'Networking', 'Cloud Migration'],
  },
]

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
              {job.company}
              <span className="exp-sep">·</span>
              <span className="exp-type">{job.type}</span>
              {job.current && <span className="exp-badge">Current</span>}
            </p>
          </div>
        </header>

        <p className="exp-summary">{job.summary}</p>

        <ul className="exp-points">
          {job.points.map((p, i) => <li key={i}>{p}</li>)}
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
        <h2 className="section-title">Working Experience</h2>
        <div className="exp-timeline">
          {jobs.map((j, i) => <ExpItem key={i} job={j} />)}
        </div>
      </div>
    </section>
  )
}
