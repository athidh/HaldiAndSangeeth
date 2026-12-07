import { motion } from 'motion/react'
import { useMemo, type CSSProperties } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { Kalash, Urli, TurmericBowl, MarigoldG, Marigold, Strand, Scallop } from '@/components/ornaments'
import Scaled from '@/components/Scaled'
import { EVENT } from '@/data'
import { useIsDesktop } from '@/hooks/media'

/*
 * Haldi and Sangeeth on one page, as one day going from afternoon to night.
 * Phones: Haldi (turmeric yellow) on top, Sangeeth (party purple) below.
 * Desktop: the two halves side by side.
 * A round badge on the seam holds what they share: the date, the venue and one Google Maps button.
 * Every moving light animates only transform/opacity, so the GPU does the work and phones stay smooth.
 */

const HALDI_BG = 'radial-gradient(700px 520px at 50% 70%,#FFE58C 0%,rgba(255,229,140,0) 70%),linear-gradient(180deg,#F6D865 0%,#F4D35E 50%,#F1C94B 100%)'
const SANGEETH_BG = 'radial-gradient(700px 420px at 50% 100%,rgba(255,110,190,.25) 0%,rgba(255,110,190,0) 70%),radial-gradient(600px 460px at 50% 35%,rgba(255,200,110,.16) 0%,rgba(255,200,110,0) 70%),linear-gradient(180deg,#2B1742 0%,#1E1030 55%,#150B22 100%)'

function MapLink({ className = '' }: { className?: string }) {
  return (
    <a href={EVENT.mapUrl} target="_blank" rel="noopener" className={`group inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-ivory px-6 py-3.5 font-sans text-[11px] uppercase tracking-[.24em] text-brown shadow-[0_14px_30px_-12px_rgba(40,20,0,.75)] transition-transform active:scale-[.97] lg:px-7 lg:text-[12px] lg:tracking-[.28em] ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
      Open in Google Maps
      <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  )
}

/** The shared date and venue, sitting on the line between afternoon and night. */
function Medallion() {
  return (
    <div className="relative z-30 -mb-[176px] -mt-[105px] flex flex-col items-center lg:absolute lg:left-1/2 lg:top-1/2 lg:m-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        className="relative grid h-[210px] w-[210px] place-items-center rounded-full border-[3px] border-gold bg-ivory text-center shadow-[0_24px_50px_-18px_rgba(30,10,40,.75)] lg:h-[270px] lg:w-[270px]">
        <div className="pointer-events-none absolute inset-[7px] rounded-full border border-gold/50" />
        <Marigold size={34} spin yellow className="absolute -top-[17px] left-1/2 -ml-[17px]" />
        <div className="px-5">
          <p className="font-sans text-[10px] uppercase tracking-[.36em] text-[#8a6a2c] lg:text-[11px]">{EVENT.day}</p>
          <p className="mt-1 font-serif text-[38px] font-light leading-none tracking-[.02em] text-brown lg:text-[48px]">{EVENT.dateShort.join('·')}</p>
          <p className="mt-2 font-script text-[24px] leading-none text-saffron lg:text-[29px]">{EVENT.venue}</p>
          <p className="mx-auto mt-2.5 max-w-[150px] font-sans text-[8.5px] uppercase leading-[1.7] tracking-[.24em] text-[#8a6a2c] lg:max-w-none lg:text-[9.5px] lg:tracking-[.2em]">One day · two celebrations</p>
        </div>
      </motion.div>
      <MapLink className="mt-5" />
    </div>
  )
}

function HaldiArt() {
  return (
    <Scaled w={760} h={460} className="relative z-[5] mx-auto mt-10 [--s:.44] min-[400px]:[--s:.5] md:[--s:.72] lg:mt-12 lg:[--s:.74]">
      <div className="relative h-[460px] w-[760px]">
        <div className="absolute left-[105px] top-[-120px] h-[550px] w-[550px] rounded-full" style={{ background: 'radial-gradient(circle at 50% 45%,#FFF6CC 0%,#FBE38A 55%,rgba(251,227,138,0) 72%)' }} />
        <div className="absolute inset-x-0 bottom-0 h-[420px]">
          <div className="absolute bottom-[10px] left-0 right-0 mx-auto h-[80px] w-[760px] rounded-[50%] bg-[#E0B23A]/45 blur-sm" />
          <div className="absolute bottom-[10px] right-[30px] w-[200px]">
            <motion.div animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 5, repeat: Infinity }} className="origin-bottom"><Kalash className="w-full" /></motion.div>
          </div>
          <div className="absolute bottom-0 left-[20px] w-[340px]"><Urli className="w-full" /></div>
          <motion.div initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.4 }} className="absolute bottom-[10px] left-[350px] w-[130px]"><TurmericBowl className="w-full" /></motion.div>
          <svg viewBox="0 0 760 420" className="absolute inset-0 h-full w-full overflow-visible">
            {[[30, 380, 22, 0], [70, 400, 16, 1], [700, 400, 20, 0], [740, 380, 15, 1], [520, 405, 15, 1], [260, 410, 13, 0]].map(([x, y, r, yy], i) => (
              <motion.g key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
                <MarigoldG cx={x} cy={y} r={r} yellow={!!yy} />
              </motion.g>
            ))}
          </svg>
        </div>
      </div>
    </Scaled>
  )
}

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
  const svgCls = 'pointer-events-none absolute inset-x-0 top-0 z-[2] h-[170px] w-full md:h-[240px] lg:h-[260px]'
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
  [10, 'rgba(255,214,120,.55)', -28, 18, 6],
  [38, 'rgba(255,110,190,.45)', 22, -20, 7.5],
  [64, 'rgba(120,220,255,.42)', -22, 24, 6.8],
  [90, 'rgba(255,190,90,.5)', 26, -16, 8.2],
]

/* soft glowing party lights drifting around: [left %, top %, size px, colour, dx, dy, seconds] */
const BOKEH: [number, number, number, string, number, number, number][] = [
  [6, 30, 90, 'rgba(255,200,110,.55)', 30, -40, 7], [18, 62, 60, 'rgba(255,120,200,.5)', -20, 30, 9], [30, 20, 46, 'rgba(140,220,255,.5)', 25, 20, 8],
  [44, 78, 80, 'rgba(255,214,120,.45)', -30, -25, 10], [58, 36, 54, 'rgba(255,140,210,.45)', 20, 35, 7.5], [72, 66, 96, 'rgba(255,190,90,.45)', -25, -30, 9.5],
  [86, 24, 64, 'rgba(130,210,255,.5)', -20, 30, 8.5], [94, 54, 50, 'rgba(255,220,140,.55)', -30, -20, 7], [12, 88, 70, 'rgba(160,120,255,.45)', 25, -30, 11],
  [64, 92, 58, 'rgba(255,120,190,.45)', -20, -35, 8],
]

function MirrorBall({ className = '' }: { className?: string }) {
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
    <div className={`pointer-events-none absolute top-0 z-[3] flex w-[60px] flex-col items-center lg:w-[90px] ${className}`}>
      <div className="h-[40px] w-px bg-[#F8E9A1]/50 lg:h-[90px]" />
      <div className="relative h-[60px] w-[60px] lg:h-[90px] lg:w-[90px]">
        {/* light flecks thrown across the room */}
        <div className="absolute left-1/2 top-1/2 -ml-[240px] -mt-[240px] h-[480px] w-[480px] animate-[gspin_40s_linear_infinite] rounded-full opacity-[.16] will-change-transform [background:repeating-conic-gradient(from_0deg,rgba(255,240,200,.9)_0deg_1.2deg,transparent_1.2deg_15deg)] [mask-image:radial-gradient(closest-side,#000_20%,transparent)] lg:-ml-[400px] lg:-mt-[400px] lg:h-[800px] lg:w-[800px]" />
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
    <div className="mx-auto mt-8 flex h-[42px] items-end justify-center gap-[5px] lg:mt-10 lg:h-[56px] lg:gap-[7px]" aria-hidden="true">
      {Array.from({ length: 15 }).map((_, i) => (
        <span key={i} className="eq-bar block h-full w-[5px] rounded-full bg-gradient-to-t from-[#FF6FB5] via-[#FFC75A] to-[#FFF3C4] lg:w-[7px]"
          style={{ animationDuration: `${0.45 + ((i * 37) % 9) / 14}s`, animationDelay: `-${(i * 0.13) % 1}s` }} />
      ))}
    </div>
  )
}

function TimeLine({ time, dark = false }: { time: string; dark?: boolean }) {
  return (
    <AnimatedContent distance={24} delay={0.15} className="mt-8 lg:mt-10">
      <div className={`mb-2 font-sans text-[11px] uppercase tracking-[.36em] ${dark ? 'text-[#FFD9A0]/80' : 'text-[#6e5418]'}`}>Time</div>
      <div className="whitespace-nowrap text-[26px] tracking-[.04em] lg:text-[32px]">{time}</div>
    </AnimatedContent>
  )
}

export default function Celebrations() {
  const desktop = useIsDesktop()

  return (
    <section id="celebrations" className="relative lg:grid lg:grid-cols-2">
      {/* ---------- afternoon: Haldi ---------- */}
      <div id="haldi" className="grain relative overflow-hidden px-6 pb-[140px] pt-20 text-center text-brown lg:px-16 lg:pb-[200px] lg:pt-[290px]" style={{ background: HALDI_BG }}>
        {desktop
          ? <><Strand length={460} size={14} offset={1} className="left-[22px] top-0 z-20" /><Strand length={300} size={11} offset={0} delay={0.2} className="left-[72px] top-0 z-20" /></>
          : <Strand length={180} size={10} offset={1} className="right-[-4px] top-0 z-20" />}
        <div className="relative z-10 mx-auto max-w-[440px]">
          <AnimatedContent distance={30} blur={6}><p className="eyebrow text-[#6e5418]">{EVENT.haldi.label} · Afternoon</p></AnimatedContent>
          <div className="mt-3 font-serif text-[96px] font-normal leading-[.86] md:text-[128px] lg:mt-5 lg:text-[150px]">
            <SplitText text="Haldi" tag="h2" splitType="chars" effect="pop" delay={80} duration={1} hoverEffect="lift" />
          </div>
          <motion.div initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.3 }} className="mt-1 font-script text-[48px] leading-none text-saffron md:text-[60px] lg:text-[68px]">
            Ceremony
          </motion.div>
          <p className="mx-auto mt-6 max-w-[400px] text-[19px] italic leading-[1.45] text-[#4e3f2c] md:text-[22px] lg:text-[24px]">{EVENT.haldi.desc}</p>
          <TimeLine time={EVENT.haldi.time} />
        </div>
        <HaldiArt />
        {/* phones: a scalloped edge where the afternoon turns into night */}
        <Scallop fill="#2B1742" className="-bottom-px lg:hidden" />
      </div>

      <Medallion />

      {/* ---------- night: Sangeeth ---------- */}
      <div id="sangeeth" className="relative overflow-hidden px-6 pb-[190px] pt-[236px] text-center text-ivory lg:px-16 lg:pb-[260px] lg:pt-[290px]" style={{ background: SANGEETH_BG }}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {BEAMS.map(([left, c, from, to, dur], i) => (
            <div key={i} className="beam" style={{ left: `${left}%`, '--c': c, '--from': `${from}deg`, '--to': `${to}deg`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.7}s` } as CSSProperties} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {BOKEH.slice(0, desktop ? BOKEH.length : 6).map(([l, t, s, c, dx, dy, dur], i) => (
            <span key={i} className="bokeh" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, '--c': c, '--dx': `${dx}px`, '--dy': `${dy}px`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.3}s` } as CSSProperties} />
          ))}
        </div>
        <FairyLights few={!desktop} />
        {/* phones: off to the side so the date badge has the middle; desktop: centred over the stage */}
        <MirrorBall className="left-[6%] lg:left-1/2 lg:-ml-[45px]" />

        {/* glowing dance floor */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px] overflow-hidden [mask-image:linear-gradient(transparent,#000_45%)] [perspective:420px] lg:h-[240px]">
          <div className="absolute -inset-x-1/2 bottom-0 h-[240%] origin-bottom [transform:rotateX(64deg)] bg-[linear-gradient(rgba(255,230,180,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,230,180,.16)_1px,transparent_1px)] bg-[size:56px_56px]">
            <span className="floor-pool left-[22%] top-[40%] [--c:rgba(255,110,190,.55)] [animation-duration:5s]" />
            <span className="floor-pool left-[48%] top-[55%] [--c:rgba(255,200,100,.55)] [animation-duration:6.5s] [animation-delay:-2s]" />
            <span className="floor-pool left-[66%] top-[35%] [--c:rgba(120,210,255,.5)] [animation-duration:5.8s] [animation-delay:-4s]" />
          </div>
        </div>

        <div className="relative z-[5] mx-auto max-w-[440px]">
          <AnimatedContent distance={30} blur={6}><p className="eyebrow text-[#FFD9A0]">{EVENT.sangeeth.label} · Evening</p></AnimatedContent>
          <div className="neon-title mt-3 font-serif text-[80px] font-light leading-[.9] text-[#FFF6DA] md:text-[112px] lg:mt-5 lg:text-[136px]">
            <SplitText text="Sangeeth" tag="h2" splitType="chars" effect="wave" delay={60} duration={1} hoverEffect="wave" />
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} className="mt-2 font-script text-[40px] leading-tight text-[#FFC75A] md:text-[50px] lg:text-[50px]">
            lights, music &amp; dance
          </motion.div>
          <p className="mx-auto mt-5 max-w-[400px] text-[19px] italic leading-[1.45] text-[#F3E6FF]/90 md:text-[22px] lg:text-[24px]">{EVENT.sangeeth.desc}</p>
          <Equalizer />
          <TimeLine time={EVENT.sangeeth.time} dark />
        </div>
      </div>

      <Scallop fill="#FFFDF5" className="-bottom-px" />
    </section>
  )
}
