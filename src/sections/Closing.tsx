import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SparklesText } from '@/components/magicui/sparkles-text'
import BlurText from '@/components/reactbits/BlurText'
import TiltedCard from '@/components/reactbits/TiltedCard'
import { Strand, MarigoldG, LeafG, Marigold } from '@/components/ornaments'
import couple from '@/assets/photos/follow-me.webp'
import { EVENT } from '@/data'
import Scaled from '@/components/Scaled'
import { useIsDesktop } from '@/hooks/media'

export default function Closing() {
  const ref = useRef<HTMLElement>(null)
  const desktop = useIsDesktop()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const rise = useTransform(scrollYProgress, [0.2, 1], desktop ? [220, 0] : [120, 0])
  const glow = useTransform(scrollYProgress, [0.3, 1], [0.2, 1])

  return (
    <section ref={ref} className="relative overflow-hidden pt-[150px] text-center lg:min-h-[1250px] lg:pt-[220px]" style={{ background: 'radial-gradient(900px 600px at 50% 70%,#FFF1B5 0%,rgba(255,241,181,0) 70%),linear-gradient(180deg,#FFFDF5 0%,#FCEFC0 55%,#F6DA74 100%)' }}>
      {(desktop ? [[60, 700, 17, 0], [140, 520, 14, 1], [220, 360, 12, 2]] : [[-6, 120, 9, 0]]).map(([x, l, s, o], i) => (
        <Strand key={`l${i}`} length={l} size={s} offset={o} delay={i * 0.12} className="top-0" style={{ left: x }} />
      ))}
      {(desktop ? [[60, 700, 17, 1], [140, 520, 14, 0], [220, 360, 12, 2]] : [[-6, 120, 9, 1]]).map(([x, l, s, o], i) => (
        <Strand key={`r${i}`} length={l} size={s} offset={o} delay={i * 0.12} className="top-0" style={{ right: x }} />
      ))}
      <p className="eyebrow text-[#9a7a3c]">{EVENT.day} · {EVENT.dateShort.join(' · ')}</p>
      <div className="mt-4 font-script text-[74px] leading-[.95] text-brown md:text-[130px] lg:mt-5 lg:text-[190px]">
        <SparklesText sparklesCount={desktop ? 14 : 7} colors={{ first: '#E99B27', second: '#F4D35E' }} className="font-script text-[74px] font-normal md:text-[130px] lg:text-[190px]">
          Thank <span className="text-marigold">you</span>
        </SparklesText>
      </div>
      <div className="mx-auto mt-5 max-w-[660px] px-8 text-[20px] italic leading-[1.5] text-[#5b4a37] md:text-[26px] lg:mt-6 lg:px-0 lg:text-[30px]">
        <BlurText text={`for being part of our story. We can't wait to celebrate with you at ${EVENT.venue}.`} delay={50} animateBy="words" className="justify-center" />
      </div>
      <p className="mt-6 font-script text-[38px] leading-tight text-saffron md:text-[48px] lg:text-[56px]">{EVENT.couple.names[0]} <span className="text-gold">&amp;</span> {EVENT.couple.names[1]}</p>

      <Scaled w={520} h={600} className="relative mx-auto mt-12 [--s:.62] min-[400px]:[--s:.68] md:[--s:.85] lg:mt-20 lg:[--s:1]">
      <motion.div style={{ y: rise }} className="relative h-[600px] w-[520px]">
        <motion.div style={{ opacity: glow }} className="absolute -inset-24 rounded-full bg-[radial-gradient(circle,rgba(255,226,122,.9),rgba(255,226,122,0)_65%)]" />
        <div className="relative overflow-hidden rounded-[260px_260px_0_0] border-[10px] border-b-0 border-[#FFF8DD] shadow-[0_0_0_1px_#C49A48]">
          {desktop ? (
            <TiltedCard gyroscope={false} imageSrc={couple} altText={`${EVENT.couple.names[0]} and ${EVENT.couple.names[1]}`} containerWidth={500} containerHeight={600} imageWidth={500} imageHeight={600} radius="250px 250px 0 0" rotateAmplitude={6} glare={0.3} glareColor="#FFF2C2" showTooltip={false} />
          ) : (
            <img src={couple} alt={`${EVENT.couple.names[0]} and ${EVENT.couple.names[1]}`} loading="lazy" decoding="async" className="block h-[600px] w-[500px] rounded-[250px_250px_0_0] object-cover" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-55% to-[#F6DA74]/90" />
        </div>
        <svg viewBox="0 0 800 660" className="pointer-events-none absolute -left-[140px] -top-[60px] h-[660px] w-[800px] overflow-visible">
          {[[60, 600, 40, 0], [110, 640, 30, 1], [30, 650, 26, 1], [740, 600, 40, 1], [690, 640, 30, 0], [770, 650, 26, 0], [160, 655, 22, 0], [640, 655, 22, 1]].map(([x, y, r, yy], i) => (
            <motion.g key={i} initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.08, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
              <LeafG x={x + (x < 400 ? -18 : 18)} y={y - 66} w={30} h={84} rot={x < 400 ? 30 : -30} />
              <MarigoldG cx={x} cy={y} r={r} yellow={!!yy} />
            </motion.g>
          ))}
        </svg>
      </motion.div>
      </Scaled>

      <footer className="relative z-10 bg-brown py-4 pb-[max(16px,env(safe-area-inset-bottom))] text-butter lg:py-6">
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 font-serif text-[20px] italic tracking-[.06em] lg:text-[26px]">
          <span>{EVENT.couple.names[0]} &amp; {EVENT.couple.names[1]}</span><Marigold size={20} yellow /><span>{EVENT.dateShort.join('.')}</span><Marigold size={20} yellow /><span>With love</span>
        </p>
        <a href={EVENT.weddingUrl} target="_blank" rel="noopener" className="mx-auto mt-3 block w-max border-b border-butter/40 pb-0.5 font-sans text-[10px] uppercase tracking-[.28em] text-butter/80 lg:mt-4 lg:text-[11px]">
          View the wedding invitation ↗
        </a>
      </footer>
    </section>
  )
}
