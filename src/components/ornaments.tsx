import { motion } from 'motion/react'
import { useMemo } from 'react'

/* ------------------------------------------------------------------ */
/*  Shared SVG gradients – mount once near the root                    */
/* ------------------------------------------------------------------ */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        <radialGradient id="mgO" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFB733" /><stop offset=".65" stopColor="#F08A12" /><stop offset="1" stopColor="#C9600A" />
        </radialGradient>
        <radialGradient id="mgY" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE27A" /><stop offset=".65" stopColor="#F7C21C" /><stop offset="1" stopColor="#D89A0B" />
        </radialGradient>
        <linearGradient id="brass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F6DC8E" /><stop offset=".35" stopColor="#D3A445" /><stop offset=".6" stopColor="#A5741F" /><stop offset="1" stopColor="#E8C56E" />
        </linearGradient>
        <linearGradient id="brassV" x1="0" x2="1">
          <stop offset="0" stopColor="#8E6419" /><stop offset=".3" stopColor="#E9C46B" /><stop offset=".55" stopColor="#FFF0B8" /><stop offset=".75" stopColor="#D2A142" /><stop offset="1" stopColor="#8A5E15" />
        </linearGradient>
        <linearGradient id="leafG" x1="0" x2="1"><stop offset="0" stopColor="#5E7D2E" /><stop offset="1" stopColor="#93AE52" /></linearGradient>
        <radialGradient id="paste" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#FFE15A" /><stop offset=".7" stopColor="#F2B90F" /><stop offset="1" stopColor="#D99A06" />
        </radialGradient>
        <radialGradient id="bulbG">
          <stop offset="0" stopColor="#FFFBE0" /><stop offset=".35" stopColor="#FFE48A" stopOpacity=".95" /><stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="flameG" cx="50%" cy="70%" r="60%">
          <stop offset="0" stopColor="#FFF7C8" /><stop offset=".45" stopColor="#FFC93C" /><stop offset="1" stopColor="#F2701B" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Marigold – ruffled rings of petals                                 */
/* ------------------------------------------------------------------ */
export function MarigoldG({ cx = 0, cy = 0, r = 20, yellow = false }: { cx?: number; cy?: number; r?: number; yellow?: boolean }) {
  const dark = yellow ? '#D39A0A' : '#B8540A'
  const mid = yellow ? '#F5BC1A' : '#EE8414'
  const light = yellow ? '#FFE27A' : '#FFB43A'
  const rings: [number, string, number][] = [[1, dark, 14], [0.74, mid, 12], [0.48, light, 9]]
  return (
    <g transform={`translate(${cx},${cy})`}>
      <circle r={r} fill={yellow ? 'url(#mgY)' : 'url(#mgO)'} />
      {rings.map(([k, c, n], ri) =>
        Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * Math.PI * 2 + ri * 0.3
          const pr = r * k
          const x = Math.cos(a) * pr * 0.62
          const y = Math.sin(a) * pr * 0.62
          return <ellipse key={`${ri}-${i}`} cx={x} cy={y} rx={pr * 0.36} ry={pr * 0.28} fill={c} opacity={0.92} transform={`rotate(${a * 57.3} ${x} ${y})`} />
        }),
      )}
      <circle r={r * 0.16} fill={yellow ? '#C98A06' : '#9C4808'} />
      <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.22} fill="#fff" opacity={0.18} />
    </g>
  )
}

export function Marigold({ size = 40, yellow = false, className = '', spin = false }: { size?: number; yellow?: boolean; className?: string; spin?: boolean }) {
  return (
    <svg
      width={size} height={size} viewBox="-22 -22 44 44" className={className}
      style={spin ? { animation: 'gspin 24s linear infinite' } : undefined}
    >
      <MarigoldG r={20} yellow={yellow} />
    </svg>
  )
}

export function LeafG({ x, y, w, h, rot }: { x: number; y: number; w: number; h: number; rot: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <path d={`M0 0 C${w / 2} ${h * 0.25} ${w / 2} ${h * 0.7} 0 ${h} C${-w / 2} ${h * 0.7} ${-w / 2} ${h * 0.25} 0 0Z`} fill="url(#leafG)" />
      <path d={`M0 ${h * 0.04} L0 ${h * 0.96}`} stroke="#3F5A1C" strokeWidth={1.1} opacity={0.6} />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Hanging garland strand – sways                                     */
/* ------------------------------------------------------------------ */
export function Strand({ length = 420, size = 15, offset = 0, delay = 0, className = '', style }: { length?: number; size?: number; offset?: number; delay?: number; className?: string; style?: React.CSSProperties }) {
  const w = size * 2 + 22
  const h = length + size * 3.4
  const step = size * 1.55
  const items: { y: number; i: number }[] = []
  for (let y = size * 0.6, i = 0; y < length; y += step, i++) items.push({ y, i })
  return (
    <motion.div
      className={`pointer-events-none absolute origin-top ${className}`} style={{ width: w, height: h, ...style }}
      initial={{ y: -h }} whileInView={{ y: 0 }} viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 60, damping: 11, delay }}
    >
      {/* the sway animates the whole <svg> box, so the GPU moves one layer instead of repainting every flower each frame */}
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="sway-el block" style={{ ['--d' as string]: `${5 + (offset % 3)}s`, ['--dl' as string]: `${-delay * 2 - offset}s` }}>
      <g>
        <line x1={w / 2} y1={0} x2={w / 2} y2={length} stroke="#7D5A1E" strokeWidth={1.2} />
        {items.map(({ y, i }) => (
          <g key={i}>
            {i % 4 === 2 && (<><LeafG x={w / 2 - 4} y={y - size * 0.4} w={size * 0.8} h={size * 1.9} rot={28} /><LeafG x={w / 2 + 4} y={y - size * 0.4} w={size * 0.8} h={size * 1.9} rot={-28} /></>)}
            <MarigoldG cx={w / 2} cy={y} r={size} yellow={(i + offset) % 3 === 1} />
          </g>
        ))}
        <path d={`M${w / 2 - size * 0.7},${length + size * 1.9} Q${w / 2},${length - size * 0.1} ${w / 2 + size * 0.7},${length + size * 1.9}Z`} fill="url(#brass)" />
        <circle cx={w / 2} cy={length + size * 2.1} r={size * 0.22} fill="#A5741F" />
      </g>
      </svg>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Toran – door-hanging of mango leaves + marigold swags              */
/* ------------------------------------------------------------------ */
export function Toran({ width = 1440, swags = 6, className = '' }: { width?: number; swags?: number; className?: string }) {
  const sw = width / swags
  const leaves = useMemo(() => Array.from({ length: Math.ceil(width / 34) }, (_, i) => i), [width])
  return (
    <svg viewBox={`0 0 ${width} 150`} preserveAspectRatio="xMidYMin slice" className={`pointer-events-none h-[92px] w-full md:h-[120px] lg:h-[150px] ${className}`} height={150}>
      <rect x={0} y={0} width={width} height={14} fill="#C49A48" />
      <rect x={0} y={14} width={width} height={2} fill="#8E6419" />
      {leaves.map((i) => (
        <LeafG key={i} x={10 + i * 34} y={12} w={22} h={56 + (i % 2) * 14} rot={0} />
      ))}
      {Array.from({ length: swags }).map((_, k) => {
        const x0 = k * sw
        const x1 = (k + 1) * sw
        return (
          <g key={k}>
            {Array.from({ length: 15 }).map((_, j) => {
              const t = j / 14
              return <MarigoldG key={j} cx={x0 + (x1 - x0) * t} cy={26 + Math.sin(Math.PI * t) * 92} r={15} yellow={(j + k) % 3 === 0} />
            })}
            <line x1={x1} y1={26} x2={x1} y2={96} stroke="#7D5A1E" />
            <MarigoldG cx={x1} cy={70} r={13} yellow />
            <MarigoldG cx={x1} cy={96} r={11} />
          </g>
        )
      })}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Brass + Haldi props                                                */
/* ------------------------------------------------------------------ */
export function Kalash({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-110 -150 220 400" className={className}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => <LeafG key={i} x={0} y={-30} w={26} h={110} rot={i * 22 - 180} />)}
      <ellipse cx={0} cy={-22} rx={38} ry={44} fill="#8A5A2A" />
      <path d="M-30 -20 Q0 -40 30 -20" stroke="#C1491F" strokeWidth={6} fill="none" />
      <path d="M-46 10 L46 10 L40 30 Q100 70 80 160 Q60 230 0 236 Q-60 230 -80 160 Q-100 70 -40 30Z" fill="url(#brassV)" />
      <rect x={-52} y={4} width={104} height={12} rx={6} fill="url(#brass)" />
      <path d="M-84 140 Q0 160 84 140" stroke="#C1491F" strokeWidth={5} fill="none" />
      <path d="M-20 90 l20 -26 l20 26 l-20 26z" fill="none" stroke="#C1491F" strokeWidth={4} />
      <ellipse cx={-30} cy={90} rx={10} ry={40} fill="#fff" opacity={0.35} />
    </svg>
  )
}

export function Urli({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-180 -50 360 140" className={className}>
      <ellipse cx={0} cy={0} rx={160} ry={34} fill="url(#paste)" />
      <path d="M-170 0 Q-150 80 0 84 Q150 80 170 0 Q150 28 0 30 Q-150 28 -170 0Z" fill="url(#brassV)" />
      <ellipse cx={0} cy={0} rx={170} ry={36} fill="none" stroke="#E9C46B" strokeWidth={6} />
      <MarigoldG cx={-60} cy={-6} r={18} yellow />
      <MarigoldG cx={30} cy={-2} r={16} />
      <MarigoldG cx={90} cy={2} r={14} yellow />
      <MarigoldG cx={-110} cy={4} r={13} />
    </svg>
  )
}

export function TurmericBowl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-70 -20 140 70" className={className}>
      <ellipse cx={0} cy={0} rx={56} ry={12} fill="url(#paste)" />
      <path d="M-60 0 Q-50 40 0 42 Q50 40 60 0Z" fill="url(#brassV)" />
      <path d="M-10 -4 q10 -8 24 -4 q8 2 16 -4 q6 6 -2 12 q-14 6 -30 4 q-10 -2 -8 -8z" fill="#C9852A" />
    </svg>
  )
}

export function Diya({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-60 -80 120 110" className={className}>
      <circle cx={0} cy={-34} r={40} fill="url(#bulbG)" opacity={0.85} />
      <g className="origin-[0px_-8px] animate-flame">
        <path d="M0 -6 C -12 -24 -5 -46 0 -58 C 5 -46 12 -24 0 -6Z" fill="url(#flameG)" />
        <path d="M0 -10 C -5 -20 -2 -32 0 -38 C 2 -32 5 -20 0 -10Z" fill="#FFF6C8" />
      </g>
      <path d="M-52 -2 Q0 50 52 -2 Q30 6 0 6 Q-30 6 -52 -2Z" fill="url(#brass)" />
      <path d="M-52 -2 Q-56 -8 -44 -6" stroke="#A5741F" strokeWidth={3} fill="none" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Instruments (for orbit)                                            */
/* ------------------------------------------------------------------ */
export function Dholak({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-20 -20 220 130" className={className}>
      <path d="M0 0 Q90 -26 180 0 L180 90 Q90 116 0 90Z" fill="#A0461C" />
      <ellipse cx={0} cy={45} rx={16} ry={45} fill="#F7E7C4" stroke="#6B2E10" strokeWidth={3} />
      <ellipse cx={180} cy={45} rx={16} ry={45} fill="#EFDCB0" stroke="#6B2E10" strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${4 + i * 20} ${i % 2 ? 88 : 2} L${24 + i * 20} ${i % 2 ? 2 : 88}`} stroke="#F4D35E" strokeWidth={2.5} />)}
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={40 + i * 36} y={-10 + Math.abs(1.5 - i) * 3} width={12} height={110 - Math.abs(1.5 - i) * 6} rx={4} fill="url(#brass)" />)}
    </svg>
  )
}
export function Tabla({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-10 -20 190 150" className={className}>
      <path d="M0 0 L70 0 L62 110 Q35 120 8 110Z" fill="#7A3B16" />
      <ellipse cx={35} cy={0} rx={35} ry={12} fill="#F2E2BE" stroke="#4A2408" strokeWidth={2} />
      <ellipse cx={35} cy={0} rx={12} ry={4} fill="#222" />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={6 + i * 10} y1={6} x2={10 + i * 9} y2={108} stroke="#E9D6A8" strokeWidth={1.2} />)}
      <path d="M84 30 Q80 0 125 0 Q170 0 166 30 Q176 110 125 118 Q74 110 84 30Z" fill="url(#brassV)" />
      <ellipse cx={125} cy={4} rx={40} ry={11} fill="#F2E2BE" stroke="#6B4A12" strokeWidth={2} />
      <ellipse cx={125} cy={4} rx={14} ry={4} fill="#222" />
    </svg>
  )
}
export function Sitar({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-70 -40 140 580" className={className}>
      <circle cx={0} cy={-10} r={22} fill="#A0561E" />
      <rect x={-9} y={0} width={18} height={420} rx={4} fill="#7A3B16" />
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-11} y={30 + i * 22} width={22} height={2} fill="#F4D35E" />)}
      {[-3, -1, 1, 3].map((i) => <circle key={i} cx={i * 4} cy={40 + Math.abs(i) * 30} r={3} fill="#F4D35E" />)}
      <ellipse cx={0} cy={470} rx={62} ry={66} fill="#A0561E" />
      <ellipse cx={0} cy={474} rx={44} ry={48} fill="none" stroke="#F4D35E" strokeWidth={2} strokeDasharray="4 4" />
      {[-2, -1, 0, 1, 2].map((i) => <line key={i} x1={i * 2.5} y1={0} x2={i * 2.5} y2={450} stroke="#FFF6DA" strokeWidth={0.6} />)}
    </svg>
  )
}
export function Shehnai({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 220" className={className}>
      <path d="M26 0 L34 0 L36 150 Q58 180 56 214 L4 214 Q2 180 24 150Z" fill="url(#brassV)" />
      {[30, 55, 80, 105, 130].map((y) => <circle key={y} cx={30} cy={y} r={3} fill="#7A3B16" />)}
      <rect x={24} y={-6} width={12} height={10} rx={3} fill="#A0561E" />
    </svg>
  )
}
export function NoteIcon({ className = '', glyph = '♪' }: { className?: string; glyph?: string }) {
  return <span className={`font-serif text-turmeric drop-shadow-[0_0_10px_rgba(255,214,110,.8)] ${className}`}>{glyph}</span>
}

/* ------------------------------------------------------------------ */
/*  Rotating mandala                                                   */
/* ------------------------------------------------------------------ */
export function Mandala({ className = '' }: { className?: string }) {
  const c = 300
  return (
    <svg viewBox="0 0 600 600" className={className}>
      {[290, 270, 250].map((r, i) => <circle key={r} cx={c} cy={c} r={r} fill="none" stroke="#C49A48" strokeWidth={i === 1 ? 1.5 : 0.8} strokeDasharray={i === 2 ? '3 6' : undefined} opacity={0.85} />)}
      {Array.from({ length: 36 }).map((_, i) => <path key={i} d={`M${c} ${c - 292} q 12 -22 0 -40 q -12 18 0 40Z`} fill={i % 2 ? '#F4D35E' : '#E99B27'} transform={`rotate(${i * 10} ${c} ${c})`} />)}
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${c} ${c - 250} C ${c + 20} ${c - 270} ${c + 20} ${c - 290} ${c} ${c - 286} C ${c - 20} ${c - 290} ${c - 20} ${c - 270} ${c} ${c - 250}Z`} fill="none" stroke="#C49A48" transform={`rotate(${i * 15} ${c} ${c})`} />)}
    </svg>
  )
}

/* scalloped section edge */
/** `split`: a second colour for the right half (where two side-by-side panels follow). */
export function Scallop({ fill, split, flip = false, className = '' }: { fill: string; split?: string; flip?: boolean; className?: string }) {
  let d = 'M0 60 L0 30 '
  for (let x = 0; x < 1440; x += 40) d += `Q${x + 20} 0 ${x + 40} 30 `
  d += 'L1440 60Z'
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="xMidYMax slice" className={`pointer-events-none absolute left-0 z-20 h-[26px] w-full md:h-[40px] lg:h-[60px] ${className}`} style={flip ? { transform: 'scaleY(-1)' } : undefined}>
      {split && <defs><linearGradient id="scallop-split" x1="0" x2="1" y1="0" y2="0"><stop offset=".5" stopColor={fill} /><stop offset=".5" stopColor={split} /></linearGradient></defs>}
      <path d={d} fill={split ? 'url(#scallop-split)' : fill} />
      {Array.from({ length: 36 }).map((_, i) => <circle key={i} cx={20 + i * 40} cy={20} r={2.4} fill="#C49A48" opacity={0.8} />)}
    </svg>
  )
}
