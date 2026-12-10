import './Education.css'
import hl from '../utils/hl'

const items = [
  {
    current: true,
    logo: '/images/logo-uthm.jpg',
    title: 'Bachelor of Computer Science (Software Engineering) with Honours',
    school: 'Universiti Tun Hussein Onn Malaysia (UTHM)',
    period: '2024 – Present',
    status: 'Final year',
    points: [
      'Specialising in software engineering for web and mobile platforms.',
      'Final Year Project: Spendly, a real-time workforce platform validated by 207 UAT test cases at a 100% pass rate.',
    ],
    links: [
      { label: 'UTHM', href: 'https://www.uthm.edu.my/en/' },
      { label: 'Faculty of Computer Science & IT (FSKTM)', href: 'https://community.uthm.edu.my/offices/info/28' },
      { label: 'ITC FSKTM', href: 'https://itcfsktm.uthm.edu.my/' },
    ],
    highlights: ['FYP: Spendly', '207 UAT cases · 100% pass', 'Graduating 2027'],
  },
  {
    logo: '/images/logo-uthm.jpg',
    title: 'Diploma in Information Technology',
    school: 'Universiti Tun Hussein Onn Malaysia (UTHM)',
    period: '2021 – 2024',
    status: 'GPA above 3.5',
    points: [
      'Maintained a GPA above 3.5 every semester, including a 4.0 in the first semester.',
      'Member of Persatuan Pelajar Diploma (PPD).',
    ],
    links: [
      { label: 'UTHM', href: 'https://www.uthm.edu.my/en/' },
    ],
    highlights: ['GPA 3.5+ every semester', '4.0 in first semester', 'Gold Medal, MGIE 2023'],
  },
]

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="edu-intro">Software engineering degree at UTHM, built on a diploma with consistently strong results.</p>
        <div className="edu-list">
          {items.map((item, i) => (
            <article key={i} className="edu-row">
              <div className="edu-logo">
                <img src={item.logo} alt="" onError={e => { e.currentTarget.style.display = 'none' }} />
              </div>
              <div className="edu-body">
                <div className="edu-head">
                  <div>
                    <h3 className="edu-title">{item.title}</h3>
                    <p className="edu-school">{item.school}</p>
                  </div>
                  <div className="edu-side">
                    <span className="edu-period">{item.period}</span>
                    <span className={item.current ? 'edu-status is-current' : 'edu-status'}>{item.status}</span>
                  </div>
                </div>
                {item.highlights && (
                  <div className="edu-highlights">
                    {item.highlights.map(h => <span key={h}>{h}</span>)}
                  </div>
                )}
                <ul className="edu-points">
                  {item.points.map((p, j) => <li key={j}>{hl(p)}</li>)}
                </ul>
                {item.links && (
                  <div className="edu-links">
                    {item.links.map(l => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
