import { motion } from 'motion/react'
import { useMemo, type CSSProperties } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { Scallop } from '@/components/ornaments'
import { MapLink } from './Haldi'
import { EVENT } from '@/data'
import { useIsDesktop } from '@/hooks/media'

/* Every moving light here animates only transform/opacity, so the GPU does the work and phones stay smooth. */

function FairyLights({ few = false }: { few?: boolean }) {
  const all: [number, number, number, number, number][] = [[0, 30, 1440, 30, 170], [0, 0, 720, 0, 120], [720, 0, 1440, 0, 140], [-100, 60, 900, 60, 220], [600, 40, 1540, 40, 190]]
  const lines = few ? all.slice(0, 3) : all
  const bulbs = useMemo(() => {
    const out: { x: number; y: number }[] = []
    lines.forEach(([x0, y0, x1, y1, sag]) => {
      for (let t = 0.03; t < 1; t += 0.035) {
        const cx = (x0 + x1) / 2, cy = y0 + sag * 2
        out.push({ x: (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y: (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1 })
      }
    })
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [few])
  const svgCls = 'pointer-events-none absolute inset-x-0 top-0 z-[2] h-[170px] w-full md:h-[240px] lg:h-[300px]'
  // Bulbs twinkle in 3 out-of-phase layers: fading a whole layer stays on the GPU.
  return (
    <>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMin slice" className={svgCls}>
        {lines.map(([x0, y0, x1, y1, sag], i) => (
          <motion.path key={i} d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + sag * 2} ${x1} ${y1}`} stroke="#F8E9A1" strokeWidth={1} fill="none" opacity={0.3}
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: i * 0.15 }} />
        ))}
      </svg>
      {[0, 1, 2].map((layer) => (
        <svg key={layer} viewBox="0 0 1440 300" preserveAspectRatio="xMidYMin slice" className={`twinkle-layer ${svgCls}`} style={{ animationDelay: `-${layer * 0.8}s` }}>
          {bulbs.filter((_, i) => i % 3 === layer).map((b, i) => (
            <g key={i}>
              <circle cx={b.x} cy={b.y + 6} r={14} fill="url(#bulbG)" />
              <circle cx={b.x} cy={b.y + 6} r={3.2} fill="#FFF7D6" />
            </g>
          ))}
        </svg>
      ))}
    </>
  )
}

/* sweeping stage spotlights: [left %, colour, from°, to°, seconds] */
const BEAMS: [number, string, number, number, number][] = [
  [8, 'rgba(255,214,120,.55)', -28, 18, 6],
  [30, 'rgba(255,110,190,.45)', 22, -20, 7.5],
  [70, 'rgba(120,220,255,.42)', -22, 24, 6.8],
  [92, 'rgba(255,190,90,.5)', 26, -16, 8.2],
]

/* soft glowing party lights drifting around: [left %, top %, size px, colour, dx, dy, seconds] */
const BOKEH: [number, number, number, string, number, number, number][] = [
  [6, 30, 90, 'rgba(255,200,110,.55)', 30, -40, 7], [18, 62, 60, 'rgba(255,120,200,.5)', -20, 30, 9], [30, 20, 46, 'rgba(140,220,255,.5)', 25, 20, 8],
  [44, 78, 80, 'rgba(255,214,120,.45)', -30, -25, 10], [58, 36, 54, 'rgba(255,140,210,.45)', 20, 35, 7.5], [72, 66, 96, 'rgba(255,190,90,.45)', -25, -30, 9.5],
  [86, 24, 64, 'rgba(130,210,255,.5)', -20, 30, 8.5], [94, 54, 50, 'rgba(255,220,140,.55)', -30, -20, 7], [12, 88, 70, 'rgba(160,120,255,.45)', 25, -30, 11],
  [64, 92, 58, 'rgba(255,120,190,.45)', -20, -35, 8],
]

function MirrorBall() {
  const tiles = useMemo(() => {
    const out: { x: number; y: number; o: number; layer: number }[] = []
    for (let y = 8; y < 92; y += 8) for (let x = 8; x < 92; x += 8) {
      if ((x - 50) ** 2 + (y - 50) ** 2 > 44 ** 2) continue
      const k = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      const r = k - Math.floor(k)
      out.push({ x, y, o: 0.25 + r * 0.6, layer: Math.floor(r * 3) })
    }
    return out
  }, [])
  return (
    <div className="pointer-events-none absolute left-1/2 top-0 z-[3] -ml-[34px] flex w-[68px] flex-col items-center lg:-ml-[50px] lg:w-[100px]">
      <div className="h-[60px] w-px bg-[#F8E9A1]/50 lg:h-[110px]" />
      <div className="relative h-[68px] w-[68px] lg:h-[100px] lg:w-[100px]">
        {/* light flecks thrown across the room */}
        <div className="absolute left-1/2 top-1/2 -ml-[280px] -mt-[280px] h-[560px] w-[560px] animate-[gspin_40s_linear_infinite] lg:-ml-[450px] lg:-mt-[450px] lg:h-[900px] lg:w-[900px] rounded-full opacity-[.16] will-change-transform [background:repeating-conic-gradient(from_0deg,rgba(255,240,200,.9)_0deg_1.2deg,transparent_1.2deg_15deg)] [mask-image:radial-gradient(closest-side,#000_20%,transparent)]" />
        <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-[0_0_24px_rgba(255,220,150,.55)]">
          <defs>
            <radialGradient id="ballG" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".45" stopColor="#C9C3D6" /><stop offset="1" stopColor="#5D5470" /></radialGradient>
            <clipPath id="ballC"><circle cx={50} cy={50} r={46} /></clipPath>
          </defs>
          <circle cx={50} cy={50} r={46} fill="url(#ballG)" />
          <g clipPath="url(#ballC)" stroke="#3A3248" strokeWidth={0.6} opacity={0.55}>
            {Array.from({ length: 12 }).map((_, i) => <line key={`h${i}`} x1={0} x2={100} y1={i * 8 + 6} y2={i * 8 + 6} />)}
            {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} y1={0} y2={100} x1={i * 8 + 6} x2={i * 8 + 6} />)}
          </g>
        </svg>
        {[0, 1, 2].map((layer) => (
          <svg key={layer} viewBox="0 0 100 100" className="twinkle-layer absolute inset-0 h-full w-full" style={{ animationDelay: `-${layer * 0.8}s`, animationDuration: '1.4s' }}>
            {tiles.filter((t) => t.layer === layer).map((t, i) => <rect key={i} x={t.x - 3} y={t.y - 3} width={6} height={6} fill="#FFF8E0" opacity={t.o} />)}
          </svg>
        ))}
      </div>
    </div>
  )
}

function Equalizer() {
  return (
    <div className="mx-auto mt-9 flex h-[46px] items-end justify-center gap-[5px] lg:mt-12 lg:h-[64px] lg:gap-[7px]" aria-hidden="true">
      {Array.from({ length: 15 }).map((_, i) => (
        <span key={i} className="eq-bar block h-full w-[5px] rounded-full bg-gradient-to-t from-[#FF6FB5] via-[#FFC75A] to-[#FFF3C4] lg:w-[7px]"
          style={{ animationDuration: `${0.45 + ((i * 37) % 9) / 14}s`, animationDelay: `-${(i * 0.13) % 1}s` }} />
      ))}
    </div>
  )
}

export default function Sangeeth() {
  const desktop = useIsDesktop()

  return (
    <section id="sangeeth" className="relative overflow-hidden pb-[200px] pt-[190px] text-center text-ivory md:pt-[240px] lg:pb-[300px] lg:pt-[320px]" style={{ background: 'radial-gradient(900px 420px at 50% 100%,rgba(255,110,190,.25) 0%,rgba(255,110,190,0) 70%),radial-gradient(700px 500px at 50% 35%,rgba(255,200,110,.16) 0%,rgba(255,200,110,0) 70%),linear-gradient(180deg,#2B1742 0%,#1E1030 55%,#150B22 100%)' }}>
      {/* stage spotlights */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {BEAMS.map(([left, c, from, to, dur], i) => (
          <div key={i} className="beam" style={{ left: `${left}%`, '--c': c, '--from': `${from}deg`, '--to': `${to}deg`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.7}s` } as CSSProperties} />
        ))}
      </div>
      {/* drifting party lights */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {BOKEH.slice(0, desktop ? BOKEH.length : 7).map(([l, t, s, c, dx, dy, dur], i) => (
          <span key={i} className="bokeh" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, '--c': c, '--dx': `${dx}px`, '--dy': `${dy}px`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.3}s` } as CSSProperties} />
        ))}
      </div>
      <FairyLights few={!desktop} />
      <MirrorBall />

      {/* glowing dance floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] overflow-hidden [mask-image:linear-gradient(transparent,#000_45%)] [perspective:420px] lg:h-[280px]">
        <div className="absolute -inset-x-1/2 bottom-0 h-[240%] origin-bottom [transform:rotateX(64deg)] bg-[linear-gradient(rgba(255,230,180,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,230,180,.16)_1px,transparent_1px)] bg-[size:56px_56px]">
          <span className="floor-pool left-[22%] top-[40%] [--c:rgba(255,110,190,.55)] [animation-duration:5s]" />
          <span className="floor-pool left-[48%] top-[55%] [--c:rgba(255,200,100,.55)] [animation-duration:6.5s] [animation-delay:-2s]" />
          <span className="floor-pool left-[66%] top-[35%] [--c:rgba(120,210,255,.5)] [animation-duration:5.8s] [animation-delay:-4s]" />
        </div>
      </div>

      <div className="relative z-[5] mx-auto w-full max-w-[680px] px-6">
        <AnimatedContent distance={40} blur={6}><p className="eyebrow text-[#FFD9A0]">{EVENT.sangeeth.label}</p></AnimatedContent>
        <div className="neon-title mt-4 font-serif text-[84px] font-light leading-[.9] text-[#FFF6DA] md:text-[120px] lg:mt-6 lg:text-[150px]">
          <SplitText text="Sangeeth" tag="h2" splitType="chars" effect="wave" delay={60} duration={1} hoverEffect="wave" />
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} className="mt-3 font-script text-[42px] leading-tight text-[#FFC75A] md:text-[54px] lg:text-[64px]">
          lights, music &amp; dance
        </motion.div>
        <p className="mx-auto mt-6 max-w-[520px] text-[20px] italic leading-[1.45] text-[#F3E6FF]/90 md:text-[24px] lg:text-[28px]">{EVENT.sangeeth.desc}</p>
        <Equalizer />
        <AnimatedContent distance={30} delay={0.2} className="mt-9 flex flex-wrap justify-center gap-x-12 gap-y-5 lg:mt-12">
          <div><div className="mb-2 font-sans text-[11px] uppercase tracking-[.36em] text-[#FFD9A0]/80">Time</div><div className="whitespace-nowrap text-[24px] tracking-[.04em] lg:text-[32px]">{EVENT.sangeeth.time}</div></div>
          <div><div className="mb-2 font-sans text-[11px] uppercase tracking-[.36em] text-[#FFD9A0]/80">Venue</div><div className="whitespace-nowrap text-[24px] tracking-[.04em] lg:text-[32px]">{EVENT.venue}</div></div>
        </AnimatedContent>
        <MapLink onDark />
      </div>
      <Scallop fill="#FFFDF5" className="-bottom-px" />
    </section>
  )
}
