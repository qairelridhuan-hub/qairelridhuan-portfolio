import { useRef } from 'react'
import Plasma from './Plasma'
import './Hero.css'

function TiltCard({ children }) {
  const ref = useRef(null)

  const onMove = e => {
    const card = ref.current
    if (!card) return
    const { left, top, width, height } = card.getBoundingClientRect()
    const x = (e.clientX - left) / width  - 0.5
    const y = (e.clientY - top)  / height - 0.5
    card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <div ref={ref} className="tilt-card" onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'
const heroStack = [
  { name: 'Laravel', logo: `${D}/laravel/laravel-original.svg` },
  { name: 'Vue 3', logo: `${D}/vuejs/vuejs-original.svg` },
  { name: 'TypeScript', logo: `${D}/typescript/typescript-original.svg` },
  { name: 'PostgreSQL', logo: `${D}/postgresql/postgresql-original.svg` },
  { name: 'React Native', logo: `${D}/react/react-original.svg` },
  { name: 'Firebase', logo: `${D}/firebase/firebase-original.svg` },
  { name: 'AWS', fa: 'fab fa-aws' },
]

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg">
        <Plasma
          color="#ffffff"
          speed={0.6}
          direction="forward"
          scale={1.1}
          opacity={0.8}
          mouseInteractive={true}
        />
      </div>

      <div className="hero-inner">
        {/* LEFT COLUMN */}
        <div className="hero-left">
          <p className="hero-greeting">
            <span className="status-dot"></span> Available for full-time roles · February 2027
            <span className="hero-greeting-sep">|</span>
            <i className="fas fa-location-dot"></i> Malaysia
          </p>

          <p className="hero-hello">Hi, I&apos;m <strong>Qairel Qayyum</strong></p>

          <h1 className="hero-headline">
            Full-stack engineer shipping <span className="hero-hl">nationwide government platforms</span>.
          </h1>

          <p className="hero-desc">
            Software Engineer Intern at Mechanikos Sdn. Bhd., building production features on
            KEMAS e-Hadir and DELIMa 3.0 with <strong>Laravel, Vue 3, PostgreSQL</strong> and
            <strong> React Native</strong>, plus AI on <strong>AWS</strong>. From requirements to UAT and handover.
          </p>

          <ul className="hero-stack" aria-label="Core stack">
            {heroStack.map(t => (
              <li key={t.name} title={t.name}>
                {t.fa ? <i className={t.fa}></i> : <img src={t.logo} alt="" loading="lazy" />}
                <span>{t.name}</span>
              </li>
            ))}
          </ul>

          <div className="hero-cta">
            <a href="/Qairel_Qayyum_Resume.pdf" className="btn-primary" target="_blank" rel="noreferrer">
              <i className="fas fa-file-arrow-down"></i> Download Resume
            </a>
            <a href="#projects" className="btn-outline">View Projects</a>
            <a href="mailto:qayyumqairel1811@gmail.com" className="hero-mail">
              <i className="fas fa-envelope"></i> qayyumqairel1811@gmail.com
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/qairel-ridhuan-093b09256/" target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="mailto:qayyumqairel1811@gmail.com" title="Email" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="tel:01162293464" title="Phone" aria-label="Phone">
              <i className="fas fa-phone"></i>
            </a>
          </div>

          <ul className="hero-proof">
            <li><strong>2</strong><span>Nationwide gov platforms<br />KEMAS · DELIMa</span></li>
            <li><strong>1st</strong><span>Place, AWS Academy<br />VIBE 2026</span></li>
            <li><strong>Gold</strong><span>Medal, Malaysia Grand<br />Invention Expo 2023</span></li>
            <li><strong>30+</strong><span>Technologies<br />in production &amp; projects</span></li>
          </ul>
        </div>

      </div>

      <div className="hero-scroll">
        <a href="#about"><i className="fas fa-chevron-down"></i></a>
      </div>
    </section>
  )
}
