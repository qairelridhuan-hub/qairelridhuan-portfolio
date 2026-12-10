import { useState } from 'react'
import Threads from './Threads'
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
    category: 'AI · 🏆 1st Place',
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
    category: 'IoT · 🏅 Gold Medal',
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

function ProjectModal({ project, onClose }) {
  return (
    <div className="proj-modal-overlay" onClick={onClose}>
      <div className="proj-modal" onClick={e => e.stopPropagation()}>
        <button className="proj-modal-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <span className="proj-modal-category">{project.category}</span>
        <h3 className="proj-modal-title">{project.title}</h3>
        <p className="proj-modal-desc">{project.brief}</p>
        <ul className="proj-modal-highlights">
          {project.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        <div className="proj-modal-stack">
          {project.stack.map(s => <span key={s}>{s}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <Threads amplitude={1} distance={0} enableMouseInteraction color={[1, 1, 1]} />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="section-title">Projects</h2>
        <p className="proj-hint">Click any card to view details</p>
      </div>

      <div className="proj-scroll-outer" style={{ position: 'relative', zIndex: 1 }}>
        <div className="proj-track">
          {projects.map((p, i) => (
            <div
              key={i}
              className="proj-card"
              onClick={() => setSelected(p)}
            >
              <div className="proj-card-top">
                <span className="proj-num">{p.number}</span>
                <span className="proj-category">{p.category}</span>
              </div>
              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-brief">{p.brief}</p>
              <div className="proj-stack">
                {p.stack.map(s => <span key={s}>{s}</span>)}
              </div>
              <div className="proj-card-footer">
                <span className="proj-view">View Details <i className="fas fa-arrow-right"></i></span>
              </div>
              <div className="proj-accent-bar" style={{ background: p.accent }} />
            </div>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
