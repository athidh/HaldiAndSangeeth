import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { Marigold, Toran, Diya } from '@/components/ornaments'
import { EVENT } from '@/data'
import { LITE_FX } from '@/lib/utils'

export default function Preloader({ onOpen, onTap }: { onOpen: () => void; onTap?: () => void }) {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 250); return () => clearTimeout(t) }, [])
  useEffect(() => { document.body.style.overflow = open ? '' : 'hidden' }, [open])
  // Make sure the page behind the doors is at the top before they swing open
  const go = () => { onTap?.(); setOpen(true); setTimeout(onOpen, 300) }

  return (
    <AnimatePresence>
      {!open && (
        <motion.div key="pre" className="fixed inset-0 z-[100] overflow-hidden" exit={{ pointerEvents: 'none' }} transition={{ duration: 1.6 }}>
          {/* two temple doors */}
          {[0, 1].map((side) => (
            <motion.div
              key={side}
              className="absolute top-0 h-full w-1/2"
              style={{ left: side ? '50%' : 0, background: '#FFD700', boxShadow: side ? 'inset 18px 0 40px -20px rgba(120,80,10,.6)' : 'inset -18px 0 40px -20px rgba(120,80,10,.6)' }}
              initial={{ x: 0 }}
              exit={{ x: side ? '102%' : '-102%', rotateY: side ? -25 : 25 }}
              transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute inset-3 rounded-[4px] border border-gold/60 lg:inset-6" />
              <div className="absolute inset-5 rounded-[4px] border border-gold/30 lg:inset-10" />
              {/* door knocker */}
              <div className={`absolute top-[80%] ${side ? 'left-5 lg:left-10' : 'right-5 lg:right-10'} -translate-y-1/2`}>
                <div className="h-11 w-11 rounded-full border-[5px] lg:h-16 lg:w-16 lg:border-[6px] border-[#C49A48] shadow-[0_6px_14px_rgba(0,0,0,.25)]" />
              </div>
            </motion.div>
          ))}
          <Toran className="absolute left-0 right-0 top-0 z-10" />

          <motion.div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center" exit={LITE_FX ? { opacity: 0, scale: 1.08 } : { opacity: 0, scale: 1.08, filter: 'blur(8px)' }} transition={{ duration: 0.6 }}>
            <motion.div initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>
              <Marigold size={84} spin className="h-16 w-16 lg:h-[84px] lg:w-[84px]" />
            </motion.div>
            <p className="eyebrow mt-8 text-[#6e5418]">You are warmly invited to</p>
            <div className="mt-4 font-serif text-[clamp(46px,13vw,128px)] font-light leading-[.9] text-brown">
              <SplitText text="Haldi & Sangeeth" tag="h1" splitType="chars" trigger="load" effect="flip" delay={45} duration={0.9} />
            </div>
            <p className="mt-4 font-script text-[clamp(34px,10vw,60px)] leading-tight text-saffron">{EVENT.couple.names[0]} &amp; {EVENT.couple.names[1]}</p>
            <p className="eyebrow mt-6 leading-[2] text-[#6e5418]">{EVENT.day} · {EVENT.dateShort.join(' · ')} · {EVENT.venue}</p>
            <motion.div className="mt-12" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, ease: 'easeOut' }}>
              <ShimmerButton onClick={go} background="linear-gradient(110deg,#A97B2C,#D9AE55,#A97B2C)" shimmerColor="#FFF6D6" className="px-8 py-4 font-sans text-[12px] uppercase tracking-[.3em] text-ivory lg:px-10 lg:py-5 lg:text-[13px] lg:tracking-[.34em] shadow-[0_18px_40px_-18px_rgba(120,80,10,.9)]">
                Open the invitation
              </ShimmerButton>
            </motion.div>
            <Diya className="absolute bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 w-16 -translate-x-1/2 lg:bottom-10 lg:w-20" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
