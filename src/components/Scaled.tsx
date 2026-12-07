import type { CSSProperties, ReactNode } from 'react'

/**
 * Renders a fixed-size desktop composition (w × h) and shrinks it uniformly on small screens.
 * The scale comes from the CSS variable --s, set with responsive classes, e.g. "[--s:.45] md:[--s:.8] lg:[--s:1]".
 */
export default function Scaled({ w, h, className = '', style, children }: { w: number; h: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={className} style={{ width: `calc(${w}px * var(--s))`, height: `calc(${h}px * var(--s))`, ...style }}>
      <div className="relative origin-top-left" style={{ width: w, height: h, transform: 'scale(var(--s))' }}>{children}</div>
    </div>
  )
}
