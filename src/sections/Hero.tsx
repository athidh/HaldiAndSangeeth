import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import BlurText from '@/components/reactbits/BlurText'
import TiltedCard from '@/components/reactbits/TiltedCard'
import Magnet from '@/components/reactbits/Magnet'
import Aurora from '@/components/reactbits/Aurora'
import { Particles } from '@/components/magicui/particles'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { MarigoldG, LeafG, Strand, Toran, Scallop } from '@/components/ornaments'
import couple from '@/assets/photos/portrait-watercolour.webp'
import { EVENT } from '@/data'
import Scaled from '@/components/Scaled'
import InView from '@/components/InView'
import { useIsDesktop } from '@/hooks/media'

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const desktop = useIsDesktop()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], [0, 180])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const raysRot = useTransform(scrollYProgress, [0, 1], [0, 90])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden pb-16 lg:min-h-[1100px] lg:pb-0" style={{ background: 'radial-gradient(1200px 700px at 70% 40%,#FFF6CF 0%,rgba(255,246,207,0) 60%),radial-gradient(900px 600px at 10% 90%,#FBE7B0 0%,rgba(251,231,176,0) 60%),linear-gradient(180deg,#FFF9E4 0%,#FDF0C4 100%)' }}>
      {/* living aurora wash in turmeric tones */}
      {desktop ? (
        <InView className="absolute inset-0 opacity-70 mix-blend-multiply">
          <Aurora colorStops={['#F8E9A1', '#F4D35E', '#F6C9A8']} amplitude={1.1} blend={0.6} speed={0.6} lightMode />
        </InView>
      ) : (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="glow-drift absolute -left-1/3 top-[8%] h-[70vw] w-[90vw] rounded-full bg-[radial-gradient(closest-side,rgba(244,211,94,.75),rgba(244,211,94,0))]" />
          <div className="glow-drift absolute -right-1/3 top-[45%] h-[80vw] w-[90vw] rounded-full bg-[radial-gradient(closest-side,rgba(246,201,168,.6),rgba(246,201,168,0))] [animation-delay:-7s]" />
        </div>
      )}
      {desktop && <InView><Particles className="absolute inset-0" quantity={140} color="#C49A48" size={0.9} staticity={40} ease={60} /></InView>}

      <Toran className="absolute inset-x-0 top-0 z-30" />
      {desktop ? (
        <>
          <Strand length={560} size={16} offset={0} className="left-[18px] top-[110px] z-30" />
          <Strand length={400} size={13} offset={1} delay={0.15} className="left-[76px] top-[110px] z-30" />
          <Strand length={560} size={16} offset={2} delay={0.1} className="right-[10px] top-[110px] z-30" />
          <Strand length={380} size={13} offset={0} delay={0.25} className="right-[66px] top-[110px] z-30" />
        </>
      ) : null}

      {/* nav */}
      <motion.nav initial={{ opacity: 0, y: -16 }} animate={started ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }} className="relative z-20 mx-9 mt-[86px] flex items-center justify-between md:mx-16 lg:absolute lg:left-[170px] lg:right-[150px] lg:top-[150px] lg:m-0">
        <div className="font-serif text-[22px] tracking-[.18em] lg:text-[26px]">{EVENT.couple.monogram[0]}<i className="mx-2 font-serif font-light not-italic text-gold">&amp;</i>{EVENT.couple.monogram[1]}</div>
        <a href="#rsvp" className="rounded-full border border-gold/70 bg-ivory/80 px-4 py-2 font-sans text-[10px] uppercase tracking-[.28em] text-[#6c5a45] lg:hidden">Attendance</a>
        <ul className="hidden gap-11 font-sans lg:flex text-[12px] uppercase tracking-[.3em] text-[#6c5a45]">
          {[['Haldi', 'haldi'], ['Sangeeth', 'sangeeth'], ['Attendance', 'rsvp']].map(([l, id], i) => (
            <li key={l}><a href={`#${id}`} className={`relative pb-1.5 transition-colors hover:text-brown ${i === 0 ? 'text-brown after:absolute after:inset-x-0 after:-bottom-0 after:h-px after:bg-gold' : ''}`}>{l}</a></li>
          ))}
        </ul>
      </motion.nav>

      {/* copy */}
      <motion.div style={{ y: desktop ? textY : 0, opacity: desktop ? fade : 1 }} className="relative z-20 mt-10 px-6 text-center lg:absolute lg:left-[170px] lg:top-[290px] lg:mt-0 lg:w-[680px] lg:px-0 lg:text-left">
        {started && (
          <>
            <BlurText text="You are warmly invited to" className="eyebrow text-[#8a6a2c]" delay={60} animateBy="letters" trigger="load" />
            <div className="mt-5 font-serif font-light leading-[.86] text-brown lg:mt-6">
              <SplitText text="Haldi" tag="h1" textAlign={desktop ? "left" : "center"} className="block text-[88px] md:text-[120px] lg:text-[150px]" splitType="chars" trigger="load" effect="rise" mask delay={70} duration={1.1} hoverEffect="wave" />
              <div className="flex items-baseline justify-center lg:justify-start lg:pl-10">
                <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.6, type: 'spring', stiffness: 120, damping: 10 }} className="mr-2 font-serif text-[68px] font-light italic text-marigold md:text-[96px] lg:mr-4 lg:text-[120px]">&amp;</motion.span>
                <SplitText text="Sangeeth" tag="span" textAlign={desktop ? "left" : "center"} className="text-[76px] md:text-[120px] lg:text-[150px]" splitType="chars" trigger="load" effect="rise" mask delay={60} duration={1.1} hoverEffect="wave" />
              </div>
            </div>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9 }} className="mt-4 font-script text-[40px] leading-tight text-saffron md:text-[52px] lg:mt-5 lg:pl-10 lg:text-[60px]">
              {EVENT.couple.names[0]} <span className="text-gold">&amp;</span> {EVENT.couple.names[1]}
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-[11px] uppercase tracking-[.26em] text-[#6c5a45] lg:mt-10 lg:justify-start lg:gap-6 lg:text-[13px] lg:tracking-[.3em]">
              <span>{EVENT.day}</span><span className="h-1.5 w-1.5 rounded-full bg-marigold" />
              <span>{EVENT.dateShort.join(' · ')}</span><span className="h-1.5 w-1.5 rounded-full bg-marigold" />
              <span>{EVENT.venue}</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 lg:mt-14 lg:justify-start lg:gap-8">
              <Magnet padding={80} magnetStrength={3}>
                <a href="#haldi">
                  <ShimmerButton background="linear-gradient(110deg,#B98A36,#D9AE55 45%,#A97B2C)" shimmerColor="#FFF6D6" className="px-7 py-4 font-sans text-[12px] uppercase tracking-[.28em] text-ivory shadow-[0_14px_30px_-14px_rgba(156,117,38,.9)] lg:px-10 lg:py-5 lg:text-[13px] lg:tracking-[.32em]">
                    Explore ↓
                  </ShimmerButton>
                </a>
              </Magnet>
            </motion.div>
          </>
        )}
      </motion.div>

      {/* couple art */}
      <motion.div style={{ y: desktop ? artY : 0 }} className="relative z-10 mx-auto mt-14 w-max lg:absolute lg:right-[120px] lg:top-[215px] lg:mt-0">
        <Scaled w={500} h={740} className="[--s:.6] min-[400px]:[--s:.64] md:[--s:.8] lg:[--s:1]">
        <motion.svg style={desktop ? { rotate: raysRot } : undefined} viewBox="0 0 1100 1100" className={`${desktop ? 'will-change-transform ' : ''}absolute left-1/2 top-[44%] -ml-[550px] -mt-[550px] h-[1100px] w-[1100px] opacity-60`}>
          {Array.from({ length: 72 }).map((_, i) => <rect key={i} x={548} y={0} width={i % 2 ? 2 : 4} height={550} fill={i % 2 ? '#F4D35E' : '#E9C46B'} opacity={i % 2 ? 0.35 : 0.55} transform={`rotate(${i * 5} 550 550)`} />)}
          <circle cx={550} cy={550} r={300} fill="none" stroke="#C49A48" strokeDasharray="2 10" opacity={0.7} />
          <circle cx={550} cy={550} r={420} fill="none" stroke="#C49A48" opacity={0.35} />
        </motion.svg>

        <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 250px 250px 24px 24px)' }} animate={started ? { clipPath: 'inset(0% 0 0 0 round 250px 250px 24px 24px)' } : {}} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} className="absolute inset-0">
          {/* phones: a still picture (the tilt card followed the finger while scrolling and redrew every frame) */}
          {desktop ? (
            <TiltedCard gyroscope={false} imageSrc={couple} altText={`${EVENT.couple.names[0]} and ${EVENT.couple.names[1]}, a watercolour portrait`} containerWidth={500} containerHeight={740} imageWidth={500} imageHeight={740} radius="250px 250px 24px 24px" rotateAmplitude={9} scaleOnHover={1.03} glare={0.35} glareColor="#FFF2C2" shadow={0.5} floating trackWindow showTooltip={false} />
          ) : (
            <img src={couple} alt={`${EVENT.couple.names[0]} and ${EVENT.couple.names[1]}, a watercolour portrait`} decoding="async" className="block h-[740px] w-[500px] rounded-[250px_250px_24px_24px] object-cover shadow-[0_30px_60px_-30px_rgba(90,64,20,.55)]" />
          )}
          <div className="pointer-events-none absolute inset-0 rounded-[250px_250px_24px_24px] ring-[14px] ring-inset ring-[#D9B366]/90 shadow-[inset_0_0_0_16px_rgba(255,248,226,.5)]" />
        </motion.div>

        {/* crown of flowers on the arch */}
        <svg viewBox="0 0 760 900" className="pointer-events-none absolute -left-[130px] -top-[90px] h-[900px] w-[760px] overflow-visible" style={{ transform: 'scale(.9)', transformOrigin: '380px 500px' }}>
          {Array.from({ length: 17 }).map((_, i) => {
            const a = Math.PI + (i / 16) * Math.PI
            const x = 380 + Math.cos(a) * 270, y = 330 + Math.sin(a) * 270
            return (
              <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={started ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 1 + i * 0.05, type: 'spring', stiffness: 200, damping: 12 }} style={{ transformOrigin: `${x}px ${y}px` }}>
                {i % 2 === 0 && <LeafG x={x} y={y - 6} w={14} h={40} rot={a * 57.3 + 90} />}
                <MarigoldG cx={x} cy={y} r={i % 4 === 0 ? 18 : 13} yellow={i % 3 === 0} />
              </motion.g>
            )
          })}
          {[[110, 820, 38, 0], [160, 860, 30, 1], [70, 870, 26, 1], [600, 820, 40, 0], [650, 860, 30, 1], [555, 865, 26, 0]].map(([x, y, r, yy], i) => (
            <motion.g key={i} initial={{ scale: 0 }} animate={started ? { scale: 1 } : {}} transition={{ delay: 1.6 + i * 0.08, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
              <LeafG x={x + (x < 380 ? -20 : 20)} y={y - 70} w={28} h={80} rot={x < 380 ? 30 : -30} />
              <MarigoldG cx={x} cy={y} r={r} yellow={!!yy} />
            </motion.g>
          ))}
        </svg>

        </Scaled>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="absolute bottom-[90px] left-1/2 z-20 hidden lg:flex -translate-x-1/2 flex-col items-center gap-3 font-sans text-[10px] uppercase tracking-[.4em] text-[#8a6a2c]">
        Scroll
        <motion.span className="block h-14 w-px bg-gradient-to-b from-gold to-transparent" animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }} transition={{ duration: 2, repeat: Infinity }} />
      </motion.div>
      <Scallop fill="#F6D865" className="-bottom-px" />
    </section>
  )
}
