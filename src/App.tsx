import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence } from 'motion/react'
import ClickSpark from '@/components/reactbits/ClickSpark'
import { ScrollProgress } from '@/components/magicui/scroll-progress'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { SvgDefs } from '@/components/ornaments'
import Petals from '@/components/Petals'
import MusicPlayer from '@/components/MusicPlayer'
import Preloader from '@/sections/Preloader'
import Hero from '@/sections/Hero'
import Celebrations from '@/sections/Celebrations'
import Rsvp from '@/sections/Rsvp'
import Closing from '@/sections/Closing'
import { useIsDesktop } from '@/hooks/media'

const params = new URLSearchParams(location.search)
const SKIP_INTRO = params.has('skip')

export default function App() {
  const [started, setStarted] = useState(SKIP_INTRO)
  const scrollVel = useRef(0)
  const [showDock, setShowDock] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const desktop = useIsDesktop()

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.play().then(() => setPlaying(true)).catch(() => {})
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }

  const startedRef = useRef(started)
  const lenisRef = useRef<Lenis | null>(null)
  // Jump (not glide) to the top. Used while the doors are still closed, so it is never seen.
  const toTop = () => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }
  const updateDock = useRef<() => void>(() => {})

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    lenisRef.current = lenis
    if (!startedRef.current) lenis.scrollTo(0, { immediate: true, force: true })
    // The "Mark your attendance" button floats at the bottom from the start, and hides once the
    // attendance (RSVP) section comes up on screen. The RSVP position is measured only on resize,
    // and React re-renders only when the button actually shows or hides.
    let rsvpTop = Infinity
    let dock = false
    const update = () => {
      const next = startedRef.current && window.scrollY + window.innerHeight < rsvpTop + 160
      if (next !== dock) { dock = next; setShowDock(next) }
    }
    updateDock.current = update
    const measure = () => { const r = document.getElementById('rsvp'); rsvpTop = r ? r.getBoundingClientRect().top + window.scrollY : Infinity; update() }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    lenis.on('scroll', (l: Lenis) => {
      scrollVel.current = l.velocity * 6
    })
    let id = 0
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    const anchors = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (a) { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')!, { duration: 1.8 }) }
    }
    document.addEventListener('click', anchors)
    window.addEventListener('scroll', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(id); ro.disconnect(); lenis.destroy(); lenisRef.current = null; document.removeEventListener('click', anchors) }
  }, [])

  useEffect(() => { startedRef.current = started; updateDock.current() }, [started])

  return (
    <ClickSpark sparkColor={['#E99B27', '#F4D35E', '#C49A48']} sparkCount={12} sparkRadius={30} sparkSize={14} shape="star" glow={0.6}>
      <SvgDefs />
      {!SKIP_INTRO && <Preloader onTap={() => { toTop(); startMusic() }} onOpen={() => setStarted(true)} />}
      <ScrollProgress className="z-[60] h-[3px] bg-gradient-to-r from-turmeric via-marigold to-gold" />
      {started && <Petals scrollVel={scrollVel} mobile={!desktop} />}
      <MusicPlayer audioRef={audioRef} playing={playing} muted={muted} onTogglePlay={togglePlay} onToggleMute={toggleMute} />
      <main className="relative mx-auto w-full overflow-x-clip lg:w-[1440px] lg:min-w-full">
        <Hero started={started} />
        <Celebrations />
        <Rsvp />
        <Closing />
      </main>
      <AnimatePresence>
        {showDock && (
          <motion.a href="#rsvp" aria-label="Mark your attendance" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 22 }} className="fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-0 right-0 z-50 mx-auto w-max lg:bottom-8">
            <ShimmerButton background="linear-gradient(110deg,#B98A36,#D9AE55 45%,#A97B2C)" shimmerColor="#FFF6D6" className="gap-2.5 px-6 py-3.5 font-sans text-[12px] uppercase tracking-[.22em] text-ivory shadow-[0_16px_34px_-12px_rgba(120,80,10,.85)] lg:px-10 lg:py-[18px] lg:text-[13px] lg:tracking-[.32em]">
              <span aria-hidden="true" className="text-[15px] leading-none">✿</span>
              Mark your attendance
            </ShimmerButton>
          </motion.a>
        )}
      </AnimatePresence>
    </ClickSpark>
  )
}
