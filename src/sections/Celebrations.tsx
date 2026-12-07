import { motion } from 'motion/react'
import { useMemo, type CSSProperties } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { Kalash, Urli, TurmericBowl, MarigoldG, Strand, Scallop, Toran } from '@/components/ornaments'
import Scaled from '@/components/Scaled'
import { EVENT } from '@/data'
import { useIsDesktop } from '@/hooks/media'

/*
 * Haldi and Sangeeth as two cards side by side, on every screen size:
 * left the Haldi card (turmeric afternoon), right the Sangeeth card (party night).
 * Above them the shared date and venue, below them one Google Maps button.
 * Every moving light animates only transform/opacity, so the GPU does the work and phones stay smooth.
 */

const CELEBRATIONS_BG = '#FBEED0'
const SECTION_BG = `radial-gradient(900px 520px at 50% 0%,#FFF7DF 0%,rgba(255,247,223,0) 70%),linear-gradient(180deg,${CELEBRATIONS_BG} 0%,#F8E5BC 100%)`
const HALDI_BG = 'radial-gradient(120% 70% at 50% 62%,#FFEFA8 0%,rgba(255,239,168,0) 70%),linear-gradient(180deg,#F8DD6E 0%,#F4D35E 55%,#EEC447 100%)'
const SANGEETH_BG = 'radial-gradient(120% 50% at 50% 100%,rgba(255,110,190,.28) 0%,rgba(255,110,190,0) 70%),radial-gradient(110% 60% at 50% 30%,rgba(255,200,110,.16) 0%,rgba(255,200,110,0) 70%),linear-gradient(180deg,#2B1742 0%,#1E1030 55%,#150B22 100%)'

/* The decoration strip across the top of each card is the same height, so both titles line up. */
const TOP_ZONE = 'pt-[66px] md:pt-[104px] lg:pt-[170px]'

function MapLink() {
  return (
    <a href={EVENT.mapUrl} target="_blank" rel="noopener" className="group inline-flex items-center gap-2.5 rounded-full bg-brown px-6 py-3.5 font-sans text-[11px] uppercase tracking-[.24em] text-butter shadow-[0_14px_30px_-12px_rgba(60,30,0,.7)] transition-transform active:scale-[.97] lg:px-8 lg:py-4 lg:text-[12px] lg:tracking-[.3em]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
      Open in Google Maps
      <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  )
}

type Dress = { caption: string; colors: readonly { name: string; hex: string }[] }

/** Bottom of each card: dress code (colour swatches) and time. Same shape in both cards, so they line up. */
function CardFooter({ time, dress, dark = false, showNames = false }: { time: string; dress: Dress; dark?: boolean; showNames?: boolean }) {
  const label = `font-sans text-[9px] uppercase tracking-[.3em] lg:text-[11px] lg:tracking-[.36em] ${dark ? 'text-[#FFD9A0]/85' : 'text-[#6e5418]'}`
  const names = dress.colors.map((c) => c.name)
  const spoken = names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}` : names[0]
  return (
    <div className="relative z-[5] mt-auto pt-4 lg:pt-8">
      <div className={`mx-auto mb-3 h-px w-10 lg:mb-5 lg:w-16 ${dark ? 'bg-[#FFD9A0]/50' : 'bg-brown/30'}`} />
      <div className={label}>Dress code</div>
      <div className="mt-2 flex flex-wrap justify-center gap-1.5 lg:mt-3 lg:gap-2.5" aria-hidden="true">
        {dress.colors.map((c) => (
          <span key={c.hex} title={c.name} className={`block h-3.5 w-3.5 rounded-full shadow-[0_2px_5px_rgba(0,0,0,.25)] ring-2 md:h-[18px] md:w-[18px] lg:h-6 lg:w-6 ${dark ? 'ring-[#FFF6DA]/70' : 'ring-white'}`} style={{ background: c.hex }} />
        ))}
      </div>
      <div className="mt-1.5 text-[13px] italic leading-tight md:text-[16px] lg:mt-2.5 lg:text-[20px]">
        {dress.caption}
        <span className={showNames ? 'sr-only lg:hidden' : 'sr-only'}>: {spoken}</span>
      </div>
      {showNames && <div className={`mt-1.5 hidden font-sans text-[12px] tracking-[.06em] lg:block ${dark ? 'text-[#FFF6DA]/75' : 'text-brown/70'}`}>{names.join(' · ')}</div>}
      <div className={`mt-4 lg:mt-6 ${label}`}>Time</div>
      <div className="mt-1 text-[15px] leading-tight tracking-[.02em] md:text-[20px] lg:mt-2 lg:text-[28px]">{time}</div>
    </div>
  )
}

function HaldiArt() {
  return (
    <Scaled w={760} h={460} className="relative z-0 mx-auto mt-3 [--s:.18] min-[380px]:[--s:.2] md:[--s:.38] lg:mt-6 lg:[--s:.6]">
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

function FairyLights({ few = false, sizeClass }: { few?: boolean; sizeClass: string }) {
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
  const svgCls = `pointer-events-none absolute inset-x-0 top-0 z-[2] w-full ${sizeClass}`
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
  [18, 'rgba(255,214,120,.55)', -26, 16, 6],
  [82, 'rgba(120,220,255,.42)', 24, -18, 6.8],
  [40, 'rgba(255,110,190,.45)', 22, -20, 7.5],
  [62, 'rgba(255,190,90,.5)', -20, 22, 8.2],
]

/* soft glowing party lights drifting around: [left %, top %, size px, colour, dx, dy, seconds] */
const BOKEH: [number, number, number, string, number, number, number][] = [
  [10, 34, 70, 'rgba(255,200,110,.55)', 20, -30, 7], [78, 58, 60, 'rgba(255,120,200,.5)', -20, 25, 9], [30, 80, 56, 'rgba(140,220,255,.45)', 20, -20, 8],
  [60, 24, 50, 'rgba(255,214,120,.45)', -20, 20, 10], [88, 84, 70, 'rgba(160,120,255,.45)', -25, -25, 9.5], [20, 60, 46, 'rgba(255,140,210,.45)', 20, 25, 7.5],
  [50, 46, 64, 'rgba(255,190,90,.4)', 25, -20, 8.5], [70, 90, 50, 'rgba(130,210,255,.45)', -20, -20, 11],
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
      <div className="h-[40px] w-px bg-[#F8E9A1]/50 lg:h-[80px]" />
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

function Equalizer({ bars }: { bars: number }) {
  return (
    <div className="relative z-[5] mx-auto mt-3 flex h-[26px] items-end justify-center gap-[3px] md:h-[36px] md:gap-[5px] lg:mt-6 lg:h-[52px] lg:gap-[7px]" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} className="eq-bar block h-full w-[4px] rounded-full bg-gradient-to-t from-[#FF6FB5] via-[#FFC75A] to-[#FFF3C4] md:w-[5px] lg:w-[7px]"
          style={{ animationDuration: `${0.45 + ((i * 37) % 9) / 14}s`, animationDelay: `-${(i * 0.13) % 1}s` }} />
      ))}
    </div>
  )
}

const CARD = 'relative flex flex-col overflow-hidden rounded-[18px] px-2.5 pb-4 text-center shadow-[0_22px_44px_-22px_rgba(70,40,10,.6)] md:rounded-[24px] md:px-5 md:pb-6 lg:rounded-[34px] lg:px-12 lg:pb-12'

export default function Celebrations() {
  const desktop = useIsDesktop()

  return (
    <section id="celebrations" className="relative overflow-hidden px-3.5 pb-24 pt-14 md:px-8 lg:px-0 lg:pb-[210px] lg:pt-[150px]" style={{ background: SECTION_BG }}>
      {desktop && <><Strand length={420} size={14} offset={1} className="left-[30px] top-0 z-20" /><Strand length={420} size={14} offset={2} delay={0.15} className="right-[30px] top-0 z-20" /></>}

      {/* shared details */}
      <div className="relative z-10 mx-auto max-w-[760px] text-center text-brown">
        <AnimatedContent distance={24} blur={6}><p className="eyebrow text-[#8a6a2c]">{EVENT.dateLong}</p></AnimatedContent>
        <h2 className="mt-3 font-serif text-[42px] font-light leading-[.95] md:text-[64px] lg:mt-5 lg:text-[92px]">One day,</h2>
        <motion.div initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.2 }} className="font-script text-[40px] leading-[1.1] text-saffron md:text-[58px] lg:text-[80px]">
          two celebrations
        </motion.div>
        <p className="mt-3 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[.28em] text-[#6e5418] lg:mt-5 lg:text-[13px] lg:tracking-[.34em]">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-current"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
          {EVENT.venue}
        </p>
      </div>

      {/* the two cards */}
      <div className="relative z-10 mx-auto mt-8 grid max-w-[1180px] grid-cols-2 gap-3 md:gap-6 lg:mt-14 lg:gap-10">
        {/* left: Haldi */}
        <motion.article id="haldi" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8 }}
          className={`${CARD} ${TOP_ZONE} border border-[#D9B366] text-brown`} style={{ background: HALDI_BG }}>
          <Toran width={480} swags={2} sizeClass="h-[54px] w-full md:h-[86px] lg:h-[140px]" className="absolute inset-x-0 top-0" />
          <p className="relative z-10 font-sans text-[9px] uppercase tracking-[.26em] text-[#6e5418] md:text-[10px] lg:text-[12px] lg:tracking-[.36em]">
            <span className="hidden md:inline">{EVENT.haldi.label} · </span>Afternoon
          </p>
          <div className="relative z-10 mt-1 font-serif text-[clamp(34px,10.5vw,46px)] leading-[.95] md:text-[72px] lg:mt-3 lg:text-[118px]">
            <SplitText text="Haldi" tag="h3" splitType="chars" effect="pop" delay={70} duration={0.9} />
          </div>
          <div className="relative z-10 font-script text-[24px] leading-[1.1] text-saffron md:text-[36px] lg:text-[56px]">Ceremony</div>
          <HaldiArt />
          <p className="relative z-10 mt-2 text-[14px] italic leading-[1.3] text-[#4e3f2c] md:text-[17px] lg:mt-4 lg:text-[22px] lg:leading-[1.4]">{EVENT.haldi.desc}</p>
          <CardFooter time={EVENT.haldi.time} dress={EVENT.haldi.dress} />
        </motion.article>

        {/* right: Sangeeth */}
        <motion.article id="sangeeth" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay: 0.1 }}
          className={`${CARD} ${TOP_ZONE} border border-[#6E4C93] text-ivory`} style={{ background: SANGEETH_BG }}>
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {BEAMS.slice(0, desktop ? 4 : 2).map(([left, c, from, to, dur], i) => (
              <div key={i} className="beam" style={{ left: `${left}%`, '--c': c, '--from': `${from}deg`, '--to': `${to}deg`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.7}s` } as CSSProperties} />
            ))}
            {BOKEH.slice(0, desktop ? 8 : 4).map(([l, t, s, c, dx, dy, dur], i) => (
              <span key={i} className="bokeh" style={{ left: `${l}%`, top: `${t}%`, width: desktop ? s * 1.4 : s * 0.7, height: desktop ? s * 1.4 : s * 0.7, '--c': c, '--dx': `${dx}px`, '--dy': `${dy}px`, animationDuration: `${dur}s`, animationDelay: `-${i * 1.3}s` } as CSSProperties} />
            ))}
          </div>
          <FairyLights few={!desktop} sizeClass="h-[60px] md:h-[96px] lg:h-[150px]" />
          <MirrorBall className="left-1/2 -ml-[30px] origin-top scale-[.55] md:scale-[.8] lg:-ml-[45px] lg:scale-[.85]" />

          {/* glowing dance floor */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[56px] overflow-hidden [mask-image:linear-gradient(transparent,#000_45%)] [perspective:300px] md:h-[90px] lg:h-[150px]">
            <div className="absolute -inset-x-1/2 bottom-0 h-[240%] origin-bottom [transform:rotateX(64deg)] bg-[linear-gradient(rgba(255,230,180,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,230,180,.16)_1px,transparent_1px)] bg-[size:40px_40px] lg:bg-[size:56px_56px]">
              <span className="floor-pool left-[30%] top-[45%] [--c:rgba(255,110,190,.55)] [animation-duration:5s]" />
              <span className="floor-pool left-[66%] top-[40%] [--c:rgba(120,210,255,.5)] [animation-duration:5.8s] [animation-delay:-4s]" />
            </div>
          </div>

          <p className="relative z-[5] font-sans text-[9px] uppercase tracking-[.26em] text-[#FFD9A0] md:text-[10px] lg:text-[12px] lg:tracking-[.36em]">
            <span className="hidden md:inline">{EVENT.sangeeth.label} · </span>Evening
          </p>
          <div className="neon-title relative z-[5] mt-1 font-serif text-[clamp(30px,9.4vw,42px)] font-light leading-[.95] text-[#FFF6DA] md:text-[64px] lg:mt-3 lg:text-[104px]">
            <SplitText text="Sangeeth" tag="h3" splitType="chars" effect="wave" delay={55} duration={0.9} />
          </div>
          <div className="relative z-[5] font-script text-[19px] leading-[1.15] text-[#FFC75A] md:text-[30px] lg:text-[46px]">lights, music &amp; dance</div>
          <Equalizer bars={desktop ? 15 : 11} />
          <p className="relative z-[5] mt-3 text-[14px] italic leading-[1.3] text-[#F3E6FF]/90 md:text-[17px] lg:mt-6 lg:text-[22px] lg:leading-[1.4]">{EVENT.sangeeth.desc}</p>
          <CardFooter time={EVENT.sangeeth.time} dress={EVENT.sangeeth.dress} dark showNames />
        </motion.article>
      </div>

      <div className="relative z-10 mt-8 text-center lg:mt-14"><MapLink /></div>

      <Scallop fill="#FFFDF5" className="-bottom-px" />
    </section>
  )
}
