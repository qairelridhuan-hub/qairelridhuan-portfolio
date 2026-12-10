import { useEffect, useRef } from 'react'
import './Cursor.css'

export default function Cursor() {
  const dotRef  = useRef(null)
  const glowRef = useRef(null)
  const pos     = useRef({ x: 0, y: 0 })
  const glow    = useRef({ x: 0, y: 0 })
  const raf     = useRef(null)

  useEffect(() => {
    const onMove = e => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
      if (!raf.current) raf.current = requestAnimationFrame(loop)
    }

    const loop = () => {
      glow.current.x += (pos.current.x - glow.current.x) * 0.14
      glow.current.y += (pos.current.y - glow.current.y) * 0.14
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${glow.current.x}px, ${glow.current.y}px)`
      }
      const settled = Math.abs(pos.current.x - glow.current.x) < 0.3 && Math.abs(pos.current.y - glow.current.y) < 0.3
      raf.current = settled ? null : requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <div ref={dotRef}  className="cursor-dot"  />
    </>
  )
}
