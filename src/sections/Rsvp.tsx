import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import confetti from 'canvas-confetti'
import SplitText from '@/components/reactbits/SplitText'
import Counter from '@/components/reactbits/Counter'
import TearTicket from '@/components/reactbits/TearTicket'
import StarBorder from '@/components/reactbits/StarBorder'
import { BorderBeam } from '@/components/magicui/border-beam'
import { CoolMode } from '@/components/magicui/cool-mode'
import { Marigold, LeafG, MarigoldG } from '@/components/ornaments'
import { EVENT } from '@/data'
import { LITE_FX } from '@/lib/utils'
import { useIsDesktop } from '@/hooks/media'

function burst() {
  const colors = ['#F4D35E', '#E99B27', '#FFE27A', '#C49A48', '#F08A12', '#FFFDF5']
  const small = innerWidth < 700
  const end = Date.now() + (small ? 700 : 1200)
  ;(function frame() {
    confetti({ particleCount: small ? 3 : 6, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors, shapes: ['circle', 'square'], scalar: 1.1 })
    confetti({ particleCount: small ? 3 : 6, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors, shapes: ['circle', 'square'], scalar: 1.1 })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
  confetti({ particleCount: small ? 70 : 160, spread: small ? 90 : 120, startVelocity: 45, origin: { y: 0.55 }, colors, ticks: 260 })
}

function Envelope() {
  return (
    <motion.svg viewBox="0 0 420 300" className="mx-auto mt-8 w-full max-w-[300px] lg:mx-0 lg:mt-16 lg:w-[420px] lg:max-w-none" initial="closed" whileInView="open" viewport={{ once: true }}>
      <rect x={20} y={60} width={380} height={220} fill="#FBEFC8" stroke="#D9BF83" />
      <motion.g variants={{ closed: { y: 70, rotate: 0 }, open: { y: 0, rotate: -3 } }} transition={{ delay: 0.6, type: 'spring', stiffness: 70 }} style={{ transformOrigin: '210px 70px' }}>
        <rect x={70} y={10} width={280} height={120} fill="#FFFDF5" stroke="#E5D3A6" />
        <text x={210} y={70} textAnchor="middle" fontFamily="Pinyon Script" fontSize={40} fill="#C49A48">You’re invited</text>
      </motion.g>
      <path d="M20 280 L170 160 M400 280 L250 160" stroke="#D9BF83" fill="none" />
      <path d="M20 280 L210 150 L400 280Z" fill="#F7E6B2" stroke="#D9BF83" />
      <motion.path d="M20 60 L210 190 L400 60" fill="#F6E2A6" stroke="#D9BF83" variants={{ closed: { scaleY: 1 }, open: { scaleY: -0.6 } }} transition={{ duration: 0.6 }} style={{ transformOrigin: '210px 60px' }} />
      <motion.g variants={{ closed: { scale: 1 }, open: { scale: 0, opacity: 0 } }} transition={{ duration: 0.3 }} style={{ transformOrigin: '210px 190px' }}>
        <circle cx={210} cy={190} r={34} fill="#C1491F" /><circle cx={210} cy={190} r={26} fill="none" stroke="#E07A4A" strokeWidth={1.5} />
        <MarigoldG cx={210} cy={190} r={15} yellow />
      </motion.g>
      <LeafG x={330} y={200} w={24} h={70} rot={40} /><MarigoldG cx={350} cy={250} r={22} /><MarigoldG cx={382} cy={232} r={16} yellow />
    </motion.svg>
  )
}

export default function Rsvp() {
  const [name, setName] = useState('')
  const [attend, setAttend] = useState<'yes' | 'no'>('yes')
  const [events, setEvents] = useState({ haldi: true, sangeeth: true })
  const [guests, setGuests] = useState(1)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [website, setWebsite] = useState('') // hidden honeypot, only bots fill it
  const desktop = useIsDesktop()

  // The free server can take ~30-50 s to wake up, so wait long and retry once if it is still starting.
  const post = async (body: object, retry = true): Promise<void> => {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 70000)
    try {
      const res = await fetch(`${EVENT.apiUrl}/api/celebrations/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      })
      if (res.ok) return
      const data = await res.json().catch(() => ({}))
      if ((res.status === 503 || res.status >= 502) && retry) {
        await new Promise((r) => setTimeout(r, 4000))
        return post(body, false)
      }
      throw new Error(data.message || 'Something went wrong. Please try again.')
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') throw new Error('The server is taking too long. Please try again in a minute.')
      if (err instanceof TypeError) throw new Error('Could not reach the server. Check your connection and try again.')
      throw err
    } finally {
      clearTimeout(timer)
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    setError('')
    const attending = attend === 'yes'
    if (name.trim().length < 2) return setError('Please type your full name.')
    if (attending && !events.haldi && !events.sangeeth) return setError('Please choose the Haldi, the Sangeeth, or both.')
    setSending(true)
    try {
      await post({
        name: name.trim(),
        attending,
        haldi: attending && events.haldi,
        sangeeth: attending && events.sangeeth,
        guests: attending ? guests : 0,
        website,
      })
      const entry = { name, attend, events, guests, at: new Date().toISOString() }
      const prev = JSON.parse(localStorage.getItem('rsvps') || '[]')
      localStorage.setItem('rsvps', JSON.stringify([...prev, entry]))
      setSent(true)
      if (attending) burst()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const chosen = [events.haldi && 'Haldi', events.sangeeth && 'Sangeeth'].filter(Boolean).join(' & ')

  return (
    <section id="rsvp" className="relative overflow-hidden bg-ivory pb-24 pt-20 lg:pb-[200px] lg:pt-[190px]">
      <div className="mx-auto grid w-full max-w-[640px] grid-cols-1 gap-10 px-4 lg:w-[1248px] lg:max-w-none lg:grid-cols-[500px_1fr] lg:gap-[110px] lg:px-0">
        <div className="px-2 lg:px-0">
          <p className="eyebrow text-gold">Kindly respond</p>
          <div className="mt-4 font-serif text-[66px] font-light leading-[.86] md:text-[90px] lg:mt-6 lg:text-[120px]"><SplitText text="Mark your" tag="h2" textAlign="left" splitType="words, chars" effect="rise" mask /></div>
          <motion.div initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.3 }} className="ml-10 mt-1 font-script text-[52px] leading-[1.1] text-marigold md:text-[64px] lg:ml-[70px] lg:mt-2 lg:text-[76px]">attendance</motion.div>
          <p className="mt-6 max-w-[420px] text-[19px] italic leading-[1.5] text-[#5b4a37] lg:mt-9 lg:text-[26px]">Let us know which celebrations you’ll join, so we can save you a seat, and a little turmeric.</p>
          <Envelope />
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form key="form" onSubmit={submit} exit={LITE_FX ? { opacity: 0, y: -30 } : { opacity: 0, y: -30, filter: 'blur(8px)' }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                className="relative overflow-hidden border border-[#E8D6A6] bg-gradient-to-b from-[#FFFDF5] to-[#FFF8E6] px-6 pb-9 pt-11 md:px-12 lg:px-[76px] lg:pb-16 lg:pt-[70px] shadow-[0_50px_90px_-60px_rgba(110,80,20,.55)]">
                {desktop && <BorderBeam size={240} duration={8} colorFrom="#E99B27" colorTo="#F4D35E" borderWidth={2} />}
                <div className="pointer-events-none absolute inset-3 border border-gold/45" />

                <label className="mb-9 block lg:mb-12">
                  <span className="mb-4 block font-sans text-[11px] uppercase tracking-[.36em] text-[#9a7a3c]">Your name</span>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your full name" className="w-full border-0 border-b border-[#CDB27A] bg-transparent pb-3.5 pt-1.5 font-serif text-[26px] text-brown outline-none lg:text-[34px] transition-colors placeholder:italic placeholder:text-[#B9A98A] focus:border-b-2 focus:border-marigold" />
                </label>

                <div className="mb-9 lg:mb-12">
                  <span className="mb-4 block font-sans text-[11px] uppercase tracking-[.36em] text-[#9a7a3c]">Will you be joining us?</span>
                  <div className="relative flex flex-col gap-3 sm:flex-row lg:gap-4">
                    {([['yes', 'Joyfully accepts'], ['no', 'Regretfully declines']] as const).map(([v, l]) => (
                      <button type="button" key={v} onClick={() => setAttend(v)} className="relative flex flex-1 items-center gap-3.5 whitespace-nowrap rounded-full border border-[#DCC69A] bg-white px-5 py-3.5 text-[19px] lg:px-6 lg:py-[18px] lg:text-[22px]">
                        {attend === v && <motion.span layoutId="pill" className="absolute inset-0 rounded-full border border-gold bg-gradient-to-r from-[#FFF1B8] to-butter shadow-[0_10px_24px_-14px_rgba(156,117,38,.7)]" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                        <span className="relative grid h-[22px] w-[22px] place-items-center rounded-full border border-gold">{attend === v && <motion.span layoutId="dot" className="h-3 w-3 rounded-full bg-marigold" />}</span>
                        <span className="relative">{l}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence>
                  {attend === 'yes' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="mb-9 lg:mb-12">
                        <span className="mb-4 block font-sans text-[11px] uppercase tracking-[.36em] text-[#9a7a3c]">Which celebrations?</span>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-[18px]">
                          {(['haldi', 'sangeeth'] as const).map((k) => {
                            const on = events[k]
                            return (
                              <motion.button type="button" key={k} whileTap={{ scale: 0.96 }} whileHover={desktop ? { y: -4, rotate: k === 'haldi' ? -1 : 1 } : undefined} onClick={() => setEvents((s) => ({ ...s, [k]: !s[k] }))}
                                className={`relative flex min-h-[88px] border text-left transition-colors lg:min-h-[118px] ${on ? (k === 'haldi' ? 'border-gold bg-gradient-to-r from-[#FFF6CF] to-[#FCE79A]' : 'border-gold bg-gradient-to-r from-[#FBE6C4] to-[#F3C887]') : 'border-[#DCC69A] bg-white'}`}>
                                <div className="grid w-[58px] place-items-center border-r border-dashed border-[#D6BE8A] lg:w-[70px]">
                                  <motion.span animate={{ rotate: on ? 0 : -90, scale: on ? 1 : 0.7 }} className={`grid h-[26px] w-[26px] place-items-center rounded-[4px] border ${on ? 'border-marigold bg-marigold' : 'border-gold'}`}>
                                    {on && <svg width={14} height={14} viewBox="0 0 14 14"><motion.path d="M2 7l3 3 7-7" stroke="#fff" strokeWidth={2} fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} /></svg>}
                                  </motion.span>
                                </div>
                                <div className="px-5 py-4 lg:px-[22px] lg:py-5">
                                  <b className="block text-[26px] font-medium leading-none lg:text-[30px]">{k === 'haldi' ? 'Haldi' : 'Sangeeth'}</b>
                                  <small className="mt-2.5 block whitespace-nowrap font-sans text-[11px] uppercase tracking-[.12em] text-[#9a7a3c]">{EVENT[k].time}</small>
                                </div>
                                {on && <Marigold size={34} yellow={k === 'haldi'} spin className="absolute -right-2 -top-3 lg:-right-3" />}
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>
                      <div className="mb-10 lg:mb-14">
                        <span className="mb-4 block font-sans text-[11px] uppercase tracking-[.36em] text-[#9a7a3c]">Number of guests</span>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex w-max items-center rounded-full border border-[#DCC69A] bg-white">
                            <motion.button whileTap={{ scale: 0.8 }} type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="h-16 w-16 text-[30px]">–</motion.button>
                            <div className="grid h-16 w-[90px] place-items-center border-x border-[#EADBB6]"><Counter value={guests} fontSize={40} textColor="#44382C" className="font-serif" duration={0.5} /></div>
                            <motion.button whileTap={{ scale: 0.8 }} type="button" onClick={() => setGuests((g) => Math.min(10, g + 1))} className="h-16 w-16 text-[30px]">+</motion.button>
                          </div>
                          <div className="max-w-[300px] text-[18px] italic text-[#8a7558] lg:text-[20px]">Including yourself.</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />

                <AnimatePresence>
                  {error && (
                    <motion.p key="err" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-5 rounded-xl border border-[#E3A58C] bg-[#FFF1EA] px-4 py-3 text-center text-[17px] italic text-[#A2412A]">
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <CoolMode options={{ particle: '🌼', particleCount: desktop ? 18 : 8, size: desktop ? 26 : 20 }}>
                  <StarBorder as="button" type="submit" disabled={sending} aria-busy={sending} color="#FFF0B8" backgroundColor="#B98A36" textColor="#FFFDF5" borderColor="#C49A48" radius={999} duration={4} stars={4} sparkle className={`w-full !py-[18px] font-sans text-[12px] uppercase tracking-[.3em] lg:!py-5 lg:text-[13px] lg:tracking-[.34em] ${sending ? 'opacity-75' : ''}`} style={{ width: '100%' }}>
                    {sending ? 'Sending…' : 'Mark my attendance →'}
                  </StarBorder>
                </CoolMode>
                {sending && <p className="mt-4 text-center text-[16px] italic text-[#8a7558]">Saving your reply… this can take a few seconds.</p>}
              </motion.form>
            ) : (
              <motion.div key="thanks" initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }} className="flex flex-col items-center pt-6 text-center">
                <p className="eyebrow text-gold">{attend === 'yes' ? 'Your entry pass' : 'Thank you for letting us know'}</p>
                <h3 className="mt-4 font-script text-[54px] leading-none text-saffron lg:text-[72px]">{attend === 'yes' ? 'See you there!' : 'You’ll be missed'}</h3>
                {attend === 'yes' && (
                  <>
                    <div className="mt-8 w-[560px] max-w-full lg:mt-10">
                      <TearTicket width={560} height={240} stubSize={150} background="linear-gradient(120deg,#FFF6CF,#F4D35E)" stubBackground="#44382C" color="#44382C" borderColor="#C49A48" border tilt
                        stub={<div className="flex h-full flex-col items-center justify-center text-butter"><span className="font-sans text-[10px] uppercase tracking-[.3em]">Admit</span><span className="font-serif text-[64px] leading-none">{guests}</span></div>}>
                        <div className="flex h-full flex-col justify-center px-9 text-left">
                          <span className="font-sans text-[10px] uppercase tracking-[.36em] text-[#6e5418]">{EVENT.dateLong}</span>
                          <span className="mt-2 font-serif text-[40px] leading-none">{chosen || 'Haldi & Sangeeth'}</span>
                          <span className="mt-2 text-[22px] italic">{name}</span>
                          <span className="mt-3 font-sans text-[10px] uppercase tracking-[.3em] text-[#6e5418]">{EVENT.venue}</span>
                        </div>
                      </TearTicket>
                    </div>
                    <p className="mt-6 font-sans text-[10px] uppercase tracking-[.26em] text-[#9a7a3c] lg:text-[11px] lg:tracking-[.3em]">Drag the stub to tear your pass</p>
                  </>
                )}
                <button onClick={() => setSent(false)} className="mt-8 border-b border-gold py-2 font-sans lg:mt-10 text-[11px] uppercase tracking-[.3em] text-[#7c6440]">Edit response</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
