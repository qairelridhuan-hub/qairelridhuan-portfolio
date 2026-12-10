import './Footer.css'

const nav = ['about', 'experience', 'projects', 'skills', 'achievements', 'contact']

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-name">Qairel Qayyum</span>
          <span className="footer-role">Full-Stack Software Engineer · Malaysia</span>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map(id => (
            <a key={id} href={`#${id}`}>{id.charAt(0).toUpperCase() + id.slice(1)}</a>
          ))}
        </nav>
        <div className="footer-social">
          <a href="https://www.linkedin.com/in/qairel-ridhuan-093b09256/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          <a href="mailto:qayyumqairel1811@gmail.com" aria-label="Email"><i className="fas fa-envelope"></i></a>
          <a href="/Qairel_Qayyum_Resume.pdf" target="_blank" rel="noreferrer" aria-label="Resume"><i className="fas fa-file-arrow-down"></i></a>
        </div>
      </div>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Qairel Qayyum Bin Muhamad Ridhuan. Designed and built with React.</p>
    </footer>
  )
}
