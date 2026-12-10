import './Education.css'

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
  },
]

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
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
                <ul className="edu-points">
                  {item.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
