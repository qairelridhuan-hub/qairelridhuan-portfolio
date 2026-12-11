import { useEffect, useState } from 'react'
import hl from '../utils/hl'
import BranchedMenu from './BranchedMenu'
import useResetOnLeave from '../hooks/useResetOnLeave'
import './Projects.css'

const projects = [
  {
    number: '01',
    category: 'Industry · Full-Stack',
    title: 'KEMAS e-Hadir (MyClass)',
    brief: 'Role-based attendance, leave, and student health module for KEMAS early-childhood premises, built at Mechanikos Sdn. Bhd.',
    stack: ['Laravel 10', 'PHP 8.3', 'PostgreSQL', 'Vue 3', 'TypeScript', 'Pinia', 'Spatie RBAC', 'PHPUnit', 'Playwright'],
    accent: '#8b5cf6',
    highlights: [
      'Owned features of the M3 (MyClass) module end to end, from requirements traceability to UAT',
      'Geofenced teacher clock-in with an out-of-radius reasoning module that stores GPS distance for supervisor review',
      'My Summary self-service attendance view with least-privilege endpoint (identity resolved server-side), covered by PHPUnit tests',
      'Mohon Cuti leave workflow as an approval state machine with self-review protection and database notifications',
      'Guru Sambilan substitute-teacher dashboard with specialisation-based suggestions',
      'E-Hadir Murid: role-gated hub for Parent, Teacher, Substitute, and PPAK with an interactive SVG body map and Excel reports',
      'Buku Manual attendance backfill with a 90-day window and PPAK approval',
      'RBAC enforced at menu, route, API, and data layers; dark mode via shared design tokens',
      'Authored UAT cases, API inventory, user manual, and a 60-minute presentation guide',
    ],
  },
  {
    number: '02',
    category: 'Industry · Gov Platform',
    title: 'DELIMa 3.0',
    brief: 'Ministry of Education national digital learning platform: UI work, QA, SRS, and administrator training tours across Borneo.',
    stack: ['UI Development', 'QA / UAT', 'SRS Documentation', 'RBAC'],
    accent: '#0ea5e9',
    highlights: [
      'Supported the official launch at BSTP, briefing teachers and students on the platform',
      'Ran a systematic QA pass across Admin, Pegawai, Guru, and Murid roles and triaged defects by module and severity',
      'Fixed flexbox/grid layout, mislabelled UI, and responsive breakpoint issues',
      'Authored SRS documentation and user manuals for Training of Trainers sessions',
      'Trained school administrators on RBAC provisioning in Labuan, Kota Kinabalu, Sandakan, and Tawau',
      'Consolidated field feedback from four sites into one prioritised defect report',
    ],
  },
  {
    number: '03',
    category: 'Mobile & Web App · FYP',
    title: 'Spendly',
    brief: 'Financial & workforce management platform for part-time workers, validated through 207 UAT test cases at a 100% pass rate.',
    stack: ['Expo', 'React Native', 'TypeScript', 'Firebase', 'Groq / LLaMA', 'Figma'],
    accent: '#6c63ff',
    highlights: [
      'Secure authentication with role-based access (Admin & Worker)',
      'GPS geofenced attendance using the Haversine formula, plus selfie check-in',
      'AI chatbot powered by Groq with LLaMA',
      'Real-time Firestore integration for hours, pay rates, and monthly summaries',
      'Admin features: shift assignment, worker management, scheduling',
      '207 UAT test cases executed with a 100% pass rate',
    ],
  },
  {
    number: '04',
    category: 'Internship Project',
    title: 'WorkPro Attendance',
    brief: 'Employee management platform with automated attendance tracking, leave management, and reporting for Aptiv Malaysia.',
    stack: ['Web Design', 'Web Development', 'Systems Analysis'],
    accent: '#00b4d8',
    highlights: [
      'Workers can clock in/out, apply for leave, and manage personal information',
      'Supervisors can review requests, manage records, and generate reports',
      'Contributed to requirements analysis, system design, and documentation',
      'Ensures efficient workforce monitoring and reduces manual processes',
    ],
  },
  {
    number: '05',
    category: 'Internship Project',
    title: 'OneDrive Migration',
    brief: 'Transitioned file storage from local servers to Microsoft OneDrive to improve data security and access across departments.',
    stack: ['Microsoft OneDrive', 'Technical Support', 'Systems Analysis'],
    accent: '#f59e0b',
    highlights: [
      'Gathered user requirements and analysed existing storage workflows',
      'Tested the migration solution and collected operational data',
      'Supported user training across departments',
      'Improved storage efficiency, access control, and scalability',
    ],
  },
  {
    number: '06',
    category: 'System Design',
    title: 'Greenhouse System',
    brief: 'Digital management system applying software engineering principles to information architecture and workflow documentation.',
    stack: ['System Architecture', 'Technical Documentation', 'Google Drive'],
    accent: '#22c55e',
    highlights: [
      'Designed scalable folder structure and data architecture',
      'Translated operational processes into a system architecture diagram',
      'Defined role-based access control',
      'Produced technical documentation covering workflow modelling and system design',
    ],
  },
  {
    number: '07',
    category: 'AI · 1st Place, VIBE 2026',
    title: 'CampusSync',
    brief: 'Smart Campus AI Assistant — won 1st Place at VIBE 2026 Hackathon (Amazon/AWS Academy × UTHM), April 2026.',
    stack: ['AWS Bedrock', 'RAG', 'Amazon Knowledge Base', 'AWS Cloud'],
    accent: '#ff9900',
    highlights: [
      'Won 1st Place at VIBE 2026 Hackathon hosted by Amazon/AWS Academy × UTHM',
      'Multi-tenant university chatbot platform deployable by any university globally',
      'Intelligent summarization of university resources and course materials',
      'Verified university resource integration via Amazon Knowledge Base',
      'Personalized study recommendations powered by AWS Bedrock RAG pipeline',
    ],
  },
  {
    number: '08',
    category: 'IoT · Gold Medal, MGIE 2023',
    title: 'Smart Health Bracelet',
    brief: 'Wearable IoT prototype that detects real-time heart rate with BPM alerts — Malaysian Grand Invention Expo 2023.',
    stack: ['Arduino IDE', 'Pulse Sensor', 'LED Indicators'],
    accent: '#f72585',
    highlights: [
      'Programmed Arduino to read pulse sensor data and calculate BPM',
      'LED indicators for normal, elevated, and abnormal heart rate warnings',
      'Refined accuracy using Serial Monitor testing',
      'Stable hardware assembly with proper sensor placement',
    ],
  },
]

const groupsDef = [
  { label: 'Industry Platforms', titles: ['KEMAS e-Hadir (MyClass)', 'DELIMa 3.0'] },
  { label: 'Internship Work', titles: ['WorkPro Attendance', 'OneDrive Migration'] },
  { label: 'Product & Academic', titles: ['Spendly', 'Greenhouse System'] },
  { label: 'Award-Winning', titles: ['CampusSync', 'Smart Health Bracelet'] },
]
const groupOf = {}
const menuItems = groupsDef.map(g => ({
  label: g.label,
  children: projects
    .filter(p => g.titles.includes(p.title))
    .map(p => {
      groupOf[p.number] = g.label
      return { value: p.number, label: p.title, icon: <span className="proj-menu-num">{p.number}</span> }
    }),
}))

export default function Projects() {
  const [active, setActive] = useState(null)
  const [pop, setPop] = useState(false)
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 600px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 600px)')
    const on = e => setPhone(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  // Scrolling away resets the section: overview back, every group minimised.
  const resets = useResetOnLeave('projects', () => { setActive(null); setPop(false) })
  const project = projects.find(p => p.number === active)

  useEffect(() => {
    if (!pop) return
    const onKey = e => { if (e.key === 'Escape') setPop(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pop])

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="proj-hint">
          {projects.length} projects, from nationwide government platforms to award-winning prototypes. Pick one to explore.
        </p>

        <div className="proj-layout">
          <div className="proj-menu">
            <p className="menu-hint"><i className="fas fa-hand-pointer"></i> Click a category to see its projects</p>
            <BranchedMenu
              key={resets}
              items={menuItems}
              defaultOpen={[]}
              defaultActive="__none"
              onToggle={(i, isOpen) => {
                // Folding the group that holds the open project returns to the overview.
                if (!isOpen && menuItems[i]?.children.some(c => c.value === active)) { setActive(null); setPop(false) }
              }}
              onSelect={v => { if (projects.some(p => p.number === v)) { setActive(v); setPop(true) } }}
              color="#f5f5f5"
              accentColor="#f5f5f5"
              lineColor="#52525b"
              width={phone ? 210 : 290}
              rowHeight={phone ? 26 : 40}
              indent={phone ? 18 : 30}
              trunk={6}
              radius={0}
              lineWidth={1}
              fontSize={phone ? 11 : 14}
              drawDuration={500}
              foldDuration={300}
            />
          </div>

          <div className={`proj-pop-backdrop${pop ? ' open' : ''}`} onClick={() => setPop(false)} />
          {project ? (
            <article className={`proj-detail${pop ? ' pop-open' : ''}`} key={project.number}>
              <button className="proj-pop-close" aria-label="Close" onClick={() => setPop(false)}>✕</button>
              <div className="proj-detail-top">
              <span className="proj-detail-num">{project.number}</span>
              <span className="proj-detail-group">{groupOf[project.number]}</span>
              </div>
              <span className="proj-detail-cat">{project.category}</span>
              <h3 className="proj-detail-title">{project.title}</h3>
              <p className="proj-detail-brief">{hl(project.brief)}</p>
              <ul className="proj-detail-points">
              {project.highlights.map((h, i) => <li key={i}>{hl(h)}</li>)}
              </ul>
              <div className="proj-detail-stack">
              {project.stack.map(t => <span key={t}>{t}</span>)}
              </div>
            </article>
          ) : (
            <div className="proj-overview">
              <span className="proj-overview-eyebrow">Overview</span>
              <h3 className="proj-overview-title">Systems built for real users, at national scale.</h3>
              <p className="proj-overview-text">
                My work spans two nationwide government platforms delivered at Mechanikos, internal
                tools from my internships, full products from idea to release, and award-winning
                prototypes. Each one was taken from requirements through build, testing and handover.
              </p>
              <ul className="proj-overview-groups">
                {groupsDef.map(g => (
                  <li key={g.label}>
                    <strong>{g.label}</strong>
                    <span>{g.titles.join(' · ')}</span>
                  </li>
                ))}
              </ul>
              <p className="proj-overview-hint">Open a group on the left and pick a project to see the details.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
