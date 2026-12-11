import { useState, useEffect } from 'react'
import hl from '../utils/hl'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AiBrain01Icon,
  AiChat02Icon,
  CheckListIcon,
  CloudServerIcon,
  File01Icon,
  Key01Icon,
  ShieldKeyIcon,
  Task01Icon,
  TestTube01Icon,
  WorkflowSquare01Icon,
} from '@hugeicons/core-free-icons'
import BranchedMenu from './BranchedMenu'
import useResetOnLeave from '../hooks/useResetOnLeave'
import './Skills.css'

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

// Each skill: logo (devicon URL) or hi (Hugeicons icon) for skills with no logo.
const groups = [
  {
    label: 'Languages',
    children: [
      { value: 'php', label: 'PHP 8', logo: `${D}/php/php-original.svg`, desc: 'Server-side language behind the Laravel backend I build on at Mechanikos: controllers, services, repositories, and Form Request validation for the KEMAS e-Hadir MyClass module.' },
      { value: 'ts', label: 'TypeScript', logo: `${D}/typescript/typescript-original.svg`, desc: 'Typed JavaScript for the Vue 3 frontend of KEMAS e-Hadir and for Spendly in React Native. Catches contract mistakes between API and UI before they ship.' },
      { value: 'js', label: 'JavaScript (ES6+)', logo: `${D}/javascript/javascript-original.svg`, desc: 'Core language across my web and mobile work, from React and Vue components to Firebase integrations and this portfolio.' },
      { value: 'java', label: 'Java', logo: `${D}/java/java-original.svg`, desc: 'Object-oriented programming, data structures, and coursework projects throughout my diploma and degree.' },
      { value: 'python', label: 'Python', logo: `${D}/python/python-original.svg`, desc: 'Scripting, automation, and data tasks, alongside coursework in algorithms and data handling.' },
      { value: 'dart', label: 'Dart', logo: `${D}/dart/dart-original.svg`, desc: 'Language of Flutter. Spendly was first built in Flutter/Dart before I migrated it to React Native and Expo.' },
      { value: 'c', label: 'C', logo: `${D}/c/c-original.svg`, desc: 'Low-level programming fundamentals: memory, pointers, and procedural problem solving.' },
      { value: 'html', label: 'HTML5 & CSS3', logo: `${D}/html5/html5-original.svg`, desc: 'Semantic markup and modern CSS (Flexbox, Grid, custom properties, design tokens) for responsive, accessible interfaces, including dark-mode tokens on KEMAS MyClass.' },
    ],
  },
  {
    label: 'Backend & Data',
    children: [
      { value: 'laravel', label: 'Laravel 10', logo: `${D}/laravel/laravel-original.svg`, desc: 'Main backend framework at Mechanikos. I follow a Controller → Service → Repository → Model layering and ship features like the leave-approval state machine and attendance aggregation.' },
      { value: 'postgres', label: 'PostgreSQL', logo: `${D}/postgresql/postgresql-original.svg`, desc: 'Database for KEMAS e-Hadir. Aggregation queries with PostgreSQL date functions, migrations, and seeders, verified against raw SQL.' },
      { value: 'spatie', label: 'Spatie Permission (RBAC)', hi: ShieldKeyIcon, desc: 'Role-based access control enforced at four layers (menu, route guard, API middleware, and data scope) for PPAK, PM, parent, and admin roles.' },
      { value: 'sanctum', label: 'Laravel Sanctum', hi: Key01Icon, desc: 'Token-based API authentication for the Vue single-page app.' },
      { value: 'firebase', label: 'Firebase', logo: `${D}/firebase/firebase-original.svg`, desc: 'Firestore and Authentication for Spendly: real-time tracking of hours, pay rates, shifts, and monthly summaries.' },
      { value: 'mysql', label: 'MySQL', logo: `${D}/mysql/mysql-original.svg`, desc: 'Relational schema design, joins, and aggregations in academic and freelance projects.' },
    ],
  },
  {
    label: 'Frontend & Mobile',
    children: [
      { value: 'vue', label: 'Vue 3', logo: `${D}/vuejs/vuejs-original.svg`, desc: 'Composition API with TypeScript, Pinia, Vue Router guards, and vue-i18n (BM/EN) on KEMAS e-Hadir: widgets, modals, and role-gated pages.' },
      { value: 'react', label: 'React', logo: `${D}/react/react-original.svg`, desc: 'Component-driven UIs with hooks, including this portfolio built with React and Vite.' },
      { value: 'rn', label: 'React Native (Expo)', logo: `${D}/react/react-original.svg`, desc: 'Spendly: cross-platform mobile app with GPS geofenced attendance (Haversine), selfie check-in, and an AI chatbot, tested on iOS and Android via Expo Go.' },
      { value: 'flutter', label: 'Flutter', logo: `${D}/flutter/flutter-original.svg`, desc: 'Cross-platform mobile UI; used for the first version of Spendly.' },
      { value: 'bootstrap', label: 'Bootstrap 5', logo: `${D}/bootstrap/bootstrap-original.svg`, desc: 'Metronic / Bootstrap 5 theme for the KEMAS MyClass interface, extended with shared SCSS design tokens.' },
      { value: 'vite', label: 'Vite', logo: `${D}/vitejs/vitejs-original.svg`, desc: 'Build tool for both KEMAS e-Hadir and this portfolio: fast dev server and optimised production builds.' },
    ],
  },
  {
    label: 'Cloud & AI',
    children: [
      { value: 'aws', label: 'AWS', hi: CloudServerIcon, desc: 'Multi-tenant cloud architecture for CampusSync, the project that won 1st Place at the AWS Academy VIBE 2026 Hackathon.' },
      { value: 'bedrock', label: 'Amazon Bedrock & RAG', hi: AiBrain01Icon, desc: 'Retrieval-Augmented Generation pipeline with Bedrock Knowledge Bases, grounding LLM answers in verified course material.' },
      { value: 'groq', label: 'Groq + LLaMA', hi: AiChat02Icon, desc: 'Powers the AI chatbot inside Spendly.' },
    ],
  },
  {
    label: 'Testing & Practice',
    children: [
      { value: 'uat', label: 'UAT', hi: CheckListIcon, desc: 'Planned and executed UAT for DELIMa 3.0 and KEMAS e-Hadir, and 207 UAT test cases at a 100% pass rate for Spendly. Includes negative cases per role.' },
      { value: 'phpunit', label: 'PHPUnit', hi: TestTube01Icon, desc: 'Feature tests that protect authorisation and aggregation rules, so a refactor that leaks another user’s data fails the build.' },
      { value: 'playwright', label: 'Playwright', logo: `${D}/playwright/playwright-original.svg`, desc: 'Browser testing and visual verification (dark-mode screenshots), plus rendering documentation to PDF.' },
      { value: 'srs', label: 'SRS Documentation', hi: File01Icon, desc: 'Software Requirements Specifications for DELIMa 3.0, used as the baseline for development and acceptance testing.' },
      { value: 'git', label: 'Git & GitHub', logo: `${D}/git/git-original.svg`, desc: 'Feature branches on a shared integration branch, conflict resolution, clean cherry-picks, and code review.' },
      { value: 'agile', label: 'Agile Delivery', hi: WorkflowSquare01Icon, desc: 'Weekly reviews, sprint-style backlog planning, and defect triage by module and severity.' },
    ],
  },
  {
    label: 'Design & Hardware',
    children: [
      { value: 'figma', label: 'Figma', logo: `${D}/figma/figma-original.svg`, desc: 'UI mockups and prototypes, including the Spendly app design.' },
      { value: 'canva', label: 'Canva', logo: `${D}/canva/canva-original.svg`, desc: 'Visual content and teaching material, including the SULAM programme “Revolusi Pembelajaran: Canva & AI”.' },
      { value: 'photoshop', label: 'Photoshop', logo: `${D}/photoshop/photoshop-original.svg`, desc: 'Image editing for presentations and promotional content.' },
      { value: 'arduino', label: 'Arduino', logo: `${D}/arduino/arduino-original.svg`, desc: 'Firmware for Lifeguardian, the smart health bracelet that won a Gold Medal at the Malaysia Grand Invention Expo 2023.' },
      { value: 'arch', label: 'System Architecture', hi: Task01Icon, desc: 'Workflow modelling and architecture diagrams, such as the Greenhouse Digital Management System.' },
    ],
  },
]

const all = groups.flatMap(g => g.children.map(c => ({ ...c, group: g.label })))

const Icon = ({ skill, size }) =>
  skill.logo
    ? <img src={skill.logo} alt="" width={size} height={size} style={{ objectFit: 'contain' }} />
    : <HugeiconsIcon icon={skill.hi} size={size} strokeWidth={1.6} />

const menuItems = groups.map(g => ({
  label: g.label,
  children: g.children.map(c => ({ value: c.value, label: c.label, icon: <Icon skill={c} size={16} /> })),
}))

export default function Skills() {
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
  const resets = useResetOnLeave('skills', () => { setActive(null); setPop(false) })
  const skill = all.find(s => s.value === active)

  useEffect(() => {
    if (!pop) return
    const onKey = e => { if (e.key === 'Escape') setPop(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pop])

  return (
    <section id="skills" className="aurora-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="skills-subtitle">
          The stack I ship with: from Laravel and Vue on national government platforms to React Native, Firebase, and AI on AWS.
        </p>

        <div className="skills-layout">
          <div className="skills-menu">
            <p className="menu-hint"><i className="fas fa-hand-pointer"></i> Click a category to see its skills</p>
            <BranchedMenu
              key={resets}
              items={menuItems}
              defaultOpen={[]}
              defaultActive="__none"
              onToggle={(i, isOpen) => {
                // Folding the group that holds the open skill returns to the overview.
                if (!isOpen && menuItems[i]?.children.some(c => c.value === active)) { setActive(null); setPop(false) }
              }}
              onSelect={v => { if (all.some(x => x.value === v)) { setActive(v); setPop(true) } }}
              color="#f5f5f5"
              accentColor="#f5f5f5"
              lineColor="#3f3f46"
              width={phone ? 200 : 280}
              rowHeight={phone ? 24 : 36}
              indent={phone ? 20 : 40}
              trunk={14}
              radius={10}
              lineWidth={1.5}
              fontSize={phone ? 11 : 14}
              drawDuration={400}
              foldDuration={300}
            />
          </div>

          {skill ? (
            <>
              <div className={`skills-pop-backdrop${pop ? ' open' : ''}`} onClick={() => setPop(false)} />
              <div className={`skills-detail${pop ? ' pop-open' : ''}`} key={skill.value}>
                <button className="skills-pop-close" aria-label="Close" onClick={() => setPop(false)}>✕</button>
                <div className="skills-detail-icon"><Icon skill={skill} size={44} /></div>
                <span className="skills-detail-group">{skill.group}</span>
                <h3 className="skills-detail-title">{skill.label}</h3>
                <p className="skills-detail-desc">{hl(skill.desc)}</p>
              </div>
            </>
          ) : (
            <div className="proj-overview skills-overview">
              <span className="proj-overview-eyebrow">Overview</span>
              <h3 className="proj-overview-title">A full-stack toolkit, proven in production.</h3>
              <p className="proj-overview-text">
                {all.length} technologies across {groups.length} areas. Laravel, PostgreSQL and Vue power the
                nationwide platforms I build at Mechanikos; React Native, Firebase and AWS carry my own
                products and award-winning prototypes; testing and documentation see each one through to handover.
              </p>
              <ul className="proj-overview-groups">
                {groups.map(g => (
                  <li key={g.label}>
                    <strong>{g.label}</strong>
                    <span>{g.children.map(c => c.label).join(' · ')}</span>
                  </li>
                ))}
              </ul>
              <p className="proj-overview-hint">Pick a skill on the left to see where and how I use it.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
