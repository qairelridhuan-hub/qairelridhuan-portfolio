import { useState, useEffect, useRef } from 'react'
import GooeyNav from './GooeyNav'
import './Navbar.css'

const links = ['about','experience','projects','skills','achievements','education','services','contact']

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [active, setActive]   = useState('')
  const [visible, setVisible] = useState(true)

  const hideTimer   = useRef(null)
  const scrollTimer = useRef(null)
  const lockRef     = useRef(false)
  const unlockTimer = useRef(null)
  const pickRef     = useRef(() => {})

  // Show navbar and reset the hide timer
  const show = () => {
    setVisible(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setVisible(false), 3000)
  }

  // Hide immediately when scrolling starts; show when it stops
  useEffect(() => {
    const onScroll = () => {
      // Scrolling started by a menu click keeps the menu on screen.
      if (lockRef.current) { show(); return }
      setVisible(false)
      clearTimeout(scrollTimer.current)
      scrollTimer.current = setTimeout(() => {
        // scroll stopped — wait for cursor move to show again
      }, 150)
    }

    const onMouseMove = () => show()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove)

    // Initial hide timer
    hideTimer.current = setTimeout(() => setVisible(false), 3000)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      clearTimeout(hideTimer.current)
      clearTimeout(scrollTimer.current)
    }
  }, [])

  // Active section tracking. A click locks the pill on its target until the
  // scroll it triggered has stopped, so passing sections don't hijack it.
  useEffect(() => {
    const pick = () => {
      const y = window.scrollY
      if (y < 80) { setActive(''); return }
      // At the very bottom, the last section wins even if it is short.
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
        setActive(links[links.length - 1]); return
      }
      let current = ''
      for (const id of links) {
        const s = document.getElementById(id)
        if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    pickRef.current = pick
    let frame = 0
    const onScroll = () => {
      if (lockRef.current) {
        clearTimeout(unlockTimer.current)
        unlockTimer.current = setTimeout(() => { lockRef.current = false; pick() }, 150)
        return
      }
      if (frame) return
      frame = requestAnimationFrame(() => { frame = 0; pick() })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    pick()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      clearTimeout(unlockTimer.current)
    }
  }, [])

  const goTo = (i) => {
    const id = i === 0 ? '' : links[i - 1]
    lockRef.current = true
    clearTimeout(unlockTimer.current)
    // Safety: unlock and re-sync even if the click causes no scroll.
    unlockTimer.current = setTimeout(() => { lockRef.current = false; pickRef.current() }, 1200)
    setActive(id)
    const el = document.getElementById(id || 'hero')
    if (window.__lenis) window.__lenis.scrollTo(el ?? 0, { duration: 0.9 })
    else el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const label = id => id.charAt(0).toUpperCase() + id.slice(1)
  const navItems = [{ label: 'Home', href: '#' }, ...links.map(l => ({ label: label(l), href: '#' }))]

  return (
    <nav
      id="navbar"
      className={visible ? 'nav-visible' : 'nav-hidden'}
      onMouseEnter={e => { e.currentTarget.classList.add('nav-hover'); show() }}
      onMouseLeave={e => e.currentTarget.classList.remove('nav-hover')}
    >
      <div className="nav-container">
        <div className="nav-gooey">
          <GooeyNav
            items={navItems}
            activeIndex={active ? links.indexOf(active) + 1 : 0}
            onChange={goTo}
            theme="dark"
            size="sm"
            frame
            particleCount={12}
            spread={40}
            animationTime={360}
            timeVariance={80}
            gooeyness={0.45}
            wobble={0.4}
            hoverEffect
          />
        </div>
        <button className={`hamburger${open ? ' open' : ''}`} aria-label="Toggle menu" onClick={() => setOpen(o => !o)}>
          <i className={`fas fa-${open ? 'times' : 'bars'}`}></i>
        </button>
      </div>

      <div className={`mobile-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`mobile-drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <span className="mobile-drawer-label">Menu</span>
        {[{ id: 'hero', text: 'Home' }, ...links.map(l => ({ id: l, text: label(l) }))].map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            style={{ transitionDelay: open ? `${80 + i * 35}ms` : '0ms' }}
            className={(active || 'hero') === item.id ? 'nav-active' : ''}
            onClick={e => { e.preventDefault(); goTo(i); setOpen(false) }}
          >
            <span className="mobile-drawer-num">{String(i + 1).padStart(2, '0')}</span>
            {item.text}
          </a>
        ))}
      </aside>
    </nav>
  )
}
