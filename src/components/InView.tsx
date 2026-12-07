import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Mounts heavy canvas/WebGL children only while they are near the screen, so off-screen effects cost nothing. */
export default function InView({ children, className = 'absolute inset-0', margin = '200px' }: { children: ReactNode; className?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return <div ref={ref} className={className}>{on && children}</div>
}
