import { useEffect, useState } from 'react'

// Returns a counter that bumps each time the section with `id` scrolls fully
// out of view, after having been on screen. Use it as a React `key` to reset.
export default function useResetOnLeave(id, onLeave) {
  const [resets, setResets] = useState(0)
  useEffect(() => {
    const el = document.getElementById(id)
    if (!el) return
    let seen = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) seen = true
      else if (seen) { seen = false; setResets(n => n + 1); onLeave?.() }
    })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  return resets
}
