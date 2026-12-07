import { lazy, Suspense } from 'react'

const Petals3D = lazy(() => import('./Petals3D'))

const PALETTE = ['#F08A12', '#F7B51C', '#FFD24A', '#E36A0C', '#FFE27A', '#F4C430']

/* ---------------- phone: CSS-only petals ----------------
   A full-screen WebGL canvas redrawn every frame over a scrolling page is the
   single biggest cost on phones. These petals animate only transform/opacity,
   so the GPU compositor moves them without touching the main thread. */
const CSS_PETALS = Array.from({ length: 18 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x) }
  return {
    left: r(1) * 100,
    size: 9 + r(2) * 9,
    fall: 11 + r(3) * 9,
    delay: -r(4) * 20,
    sway: 14 + r(5) * 26,
    swayDur: 3 + r(6) * 3,
    spin: 3.5 + r(7) * 4,
    color: PALETTE[i % PALETTE.length],
  }
})

function CssPetals() {
  return (
    <div className="petals-layer pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {CSS_PETALS.map((p, i) => (
        <span key={i} className="petal-fall" style={{ left: `${p.left}%`, animationDuration: `${p.fall}s`, animationDelay: `${p.delay}s` }}>
          <span className="petal-sway" style={{ ['--sway' as string]: `${p.sway}px`, animationDuration: `${p.swayDur}s`, animationDelay: `${p.delay}s` }}>
            <span className="petal-spin" style={{ width: p.size, height: p.size * 1.35, animationDuration: `${p.spin}s`, animationDelay: `${p.delay}s`, background: `radial-gradient(circle at 35% 30%, #FFF3B0 0%, ${p.color} 55%)` }} />
          </span>
        </span>
      ))}
    </div>
  )
}

/** Falling marigold petals: CSS on phones/tablets, WebGL (lazy-loaded) on desktop. */
export default function Petals({ scrollVel, mobile = false }: { scrollVel: React.MutableRefObject<number>; mobile?: boolean }) {
  if (mobile) return <CssPetals />
  return <Suspense fallback={null}><Petals3D scrollVel={scrollVel} /></Suspense>
}
