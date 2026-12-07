import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import BlurText from '@/components/reactbits/BlurText'
import Counter from '@/components/reactbits/Counter'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { Particles } from '@/components/magicui/particles'
import { Kalash, Urli, TurmericBowl, MarigoldG, Strand, Scallop } from '@/components/ornaments'
import { EVENT } from '@/data'
import Scaled from '@/components/Scaled'
import InView from '@/components/InView'
import { useIsDesktop } from '@/hooks/media'

export function DateBlock({ dark = false }: { dark?: boolean }) {
  const desktop = useIsDesktop()
  const line = dark ? 'bg-[#FFF6DA]/40' : 'bg-brown/35'
  return (
    <div className="mt-10 flex items-stretch lg:mt-16">
      <div className={`rotate-180 border-r px-3 font-sans text-[10px] uppercase tracking-[.4em] [writing-mode:vertical-rl] lg:px-[18px] lg:text-[12px] lg:tracking-[.5em] ${dark ? 'border-[#FFF6DA]/40' : 'border-brown/35'}`}>{EVENT.day}</div>
      <div className="flex items-center pl-3 lg:pl-6">
        {EVENT.dateShort.map((n, i) => (
          <div key={n} className="flex items-center">
            {i > 0 && <i className={`h-[52px] w-px lg:h-[90px] ${line}`} />}
            <div className="px-3.5 lg:px-6">
              <Counter value={Number(n)} minDigits={2} fontSize={desktop ? 104 : 60} fontWeight={300} textColor={dark ? '#FFF6DA' : '#44382C'} motionBlur={desktop} stagger={0.08} intro duration={1.4} className="font-serif" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** A solid, high-contrast button (the old underlined text link washed out over bright backgrounds). */
export function MapLink({ onDark = false }: { onDark?: boolean }) {
  return (
    <a href={EVENT.mapUrl} target="_blank" rel="noopener" className={`group relative z-10 mt-8 inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-sans text-[11px] uppercase tracking-[.24em] shadow-[0_12px_28px_-12px_rgba(60,30,0,.7)] transition-transform active:scale-[.97] lg:mt-11 lg:px-8 lg:py-4 lg:text-[12px] lg:tracking-[.32em] ${onDark ? 'bg-ivory text-brown' : 'bg-brown text-butter'}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
      Open in Google Maps
      <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  )
}

export default function Haldi() {
  const ref = useRef<HTMLElement>(null)
  const desktop = useIsDesktop()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const numY = useTransform(scrollYProgress, [0, 1], [180, -220])
  const kalashY = useTransform(scrollYProgress, [0, 1], [50, -30])
  const urliX = useTransform(scrollYProgress, [0, 1], [-50, 30])
  const discScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 0.95])

  return (
    <section ref={ref} id="haldi" className="grain relative overflow-hidden pb-24 pt-24 lg:min-h-[1200px] lg:pb-[220px] lg:pt-[200px]" style={{ background: 'radial-gradient(900px 600px at 78% 55%,#FFE58C 0%,rgba(255,229,140,0) 70%),linear-gradient(180deg,#F6D865 0%,#F4D35E 50%,#F1C94B 100%)' }}>
      {desktop && <InView><Particles className="absolute inset-0" quantity={90} color="#FFF6D6" size={1.6} vy={-0.15} staticity={30} /></InView>}
      <motion.div style={{ y: numY }} className="pointer-events-none absolute -left-3 top-[40px] font-serif text-[240px] lg:left-[60px] lg:top-[120px] lg:text-[520px] font-light leading-[.8] tracking-[-.04em] text-transparent [-webkit-text-stroke:1.5px_rgba(68,56,44,.18)]">01</motion.div>

      {desktop ? (
        <>
          <Strand length={520} size={15} offset={1} className="right-[20px] top-0 z-20" />
          <Strand length={360} size={12} offset={0} delay={0.2} className="right-[70px] top-0 z-20" />
        </>
      ) : <Strand length={200} size={10} offset={1} className="right-[-4px] top-0 z-20" />}

      <div className="relative z-10 mx-auto max-w-[680px] px-6 lg:mx-0 lg:ml-[150px] lg:w-[600px] lg:max-w-none lg:px-0">
        <AnimatedContent distance={40} duration={0.9} blur={6}><p className="eyebrow text-[#6e5418]">{EVENT.haldi.label}</p></AnimatedContent>
        <div className="mt-4 font-serif text-[108px] font-normal leading-[.82] tracking-[-.01em] text-brown md:text-[150px] lg:mt-6 lg:text-[190px]">
          <SplitText text="Haldi" tag="h2" textAlign="left" splitType="chars" effect="pop" delay={80} duration={1} hoverEffect="lift" />
        </div>
        <motion.div initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.4 }} className="ml-[96px] mt-1 font-script text-[54px] leading-none text-saffron md:ml-[150px] md:text-[76px] lg:ml-[190px] lg:mt-1.5 lg:text-[92px]">
          Ceremony
        </motion.div>
        <div className="mt-7 max-w-[520px] text-[21px] italic leading-[1.45] text-[#4e3f2c] md:text-[26px] lg:mt-11 lg:text-[30px]">
          <BlurText text={EVENT.haldi.desc} delay={40} animateBy="words" effect="drift" />
        </div>
        <DateBlock />
        <AnimatedContent distance={30} delay={0.2} className="mt-8 flex flex-wrap gap-x-10 gap-y-5 lg:mt-10 lg:gap-14">
          <div><div className="mb-2.5 font-sans text-[11px] uppercase tracking-[.36em] opacity-75">Time</div><div className="whitespace-nowrap text-[24px] tracking-[.04em] lg:text-[32px] lg:tracking-[.06em]">{EVENT.haldi.time}</div></div>
          <div><div className="mb-2.5 font-sans text-[11px] uppercase tracking-[.36em] opacity-75">Venue</div><div className="whitespace-nowrap text-[24px] tracking-[.04em] lg:text-[32px] lg:tracking-[.06em]">{EVENT.venue}</div></div>
        </AnimatedContent>
        <MapLink />
      </div>

      {/* art */}
      <Scaled w={760} h={460} className="relative z-[5] mx-auto mt-12 [--s:.46] min-[400px]:[--s:.5] md:[--s:.85] lg:absolute lg:bottom-[170px] lg:right-[40px] lg:mt-0 lg:[--s:1.05]">
      <div className="relative h-[460px] w-[760px]">
        <motion.div style={{ scale: discScale }} className="absolute left-[105px] top-[-120px] h-[550px] w-[550px] rounded-full will-change-transform" >
          <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle at 50% 45%,#FFF6CC 0%,#FBE38A 55%,rgba(251,227,138,0) 72%)' }} />
        </motion.div>
        {/* floor of flowers + brass */}
        <div className="absolute inset-x-0 bottom-0 h-[420px]">
          <div className="absolute bottom-[10px] left-0 right-0 mx-auto h-[80px] w-[760px] rounded-[50%] bg-[#E0B23A]/45 blur-sm" />
          <motion.div style={{ y: kalashY }} className="absolute bottom-[10px] right-[30px] w-[200px]">
            <motion.div animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 5, repeat: Infinity }} className="origin-bottom"><Kalash className="w-full" /></motion.div>
          </motion.div>
          <motion.div style={{ x: urliX }} className="absolute bottom-[0px] left-[20px] w-[340px]"><Urli className="w-full" /></motion.div>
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
      <Scallop fill="#2B1742" className="-bottom-px" />
    </section>
  )
}
