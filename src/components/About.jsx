import { useRef } from 'react'
import useCounter from '../hooks/useCounter'
import useFadeIn from '../hooks/useFadeIn'
import './About.css'

function Stat({ target, suffix, label }) {
  const ref = useRef(null)
  const count = useCounter(target, ref)
  return (
    <div className="about-stat" ref={ref}>
      <span className="about-stat-num">{count}{suffix}</span>
      <span className="about-stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const ref = useFadeIn()
  return (
    <section id="about">
      <div className="container">
        <div className="about-card fade-in" ref={ref}>

          {/* content */}
          <div className="about-content">
            <h2 className="about-heading">
              About <span className="about-heading-accent">Me</span>
            </h2>
            <p className="about-tagline">An engineer who takes features from requirements to production, and documents the way.</p>

            <dl className="about-facts">
              <div><dt>Seeking</dt><dd>Junior Full-Stack Software Engineer</dd></div>
              <div><dt>Available</dt><dd>February 2027, full-time</dd></div>
              <div><dt>Based in</dt><dd>Malaysia</dd></div>
              <div><dt>Degree</dt><dd>B.CS (Software Engineering), UTHM</dd></div>
            </dl>

            <p className="about-bio">
              I'm a <strong>Software Engineer Intern at Mechanikos Sdn. Bhd.</strong> and a final-year Software Engineering student at UTHM, shipping production code for <strong><mark className="num">two</mark> nationwide government platforms</strong> used by educators, parents, and administrators across Malaysia.
            </p>
            <p className="about-bio">
              On <strong>KEMAS e-Hadir</strong>, the national early-childhood education system under KKDW, I own MyClass module features end to end in <strong>Laravel 10, PostgreSQL, and Vue 3 with TypeScript</strong>: geofenced GPS attendance, a leave-approval state machine, substitute-teacher assignment, and student health declarations, all secured with <strong>role-based access control at <mark className="num">four layers</mark></strong> and verified through PHPUnit and Playwright UAT.
            </p>
            <p className="about-bio">
              On <strong>DELIMa 3.0</strong>, the Ministry of Education's national digital learning platform, I engineered UI components, authored the SRS, ran UAT cycles, supported the official launch, and trained school administrators across Labuan, Kota Kinabalu, Sandakan, and Tawau.
            </p>
            <p className="about-bio">
              Beyond industry work, I won <strong><mark className="num">1st Place</mark> at the AWS Academy VIBE 2026 Hackathon</strong> with a multi-tenant RAG assistant on Amazon Bedrock, and architected <strong>Spendly</strong>, a real-time workforce platform validated by <mark className="num">207 UAT test cases</mark> at a <mark className="num">100% pass rate</mark>.
            </p>

            <div className="about-stats">
              <Stat target={30} suffix="+" label="Technologies" />
              <Stat target={8}  suffix=""  label="Projects" />
              <Stat target={2}  suffix=""  label="Internships" />
              <Stat target={207} suffix="" label="UAT cases · 100% pass" />
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="/Qairel_Qayyum_CV.pdf" download className="about-cv-btn" target="_blank" rel="noreferrer">
                Download CV <i className="fas fa-download"></i>
              </a>
              <a href="/Qairel_Qayyum_Resume.pdf" download className="about-cv-btn" target="_blank" rel="noreferrer">
                Download Resume <i className="fas fa-download"></i>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
