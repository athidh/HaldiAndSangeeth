import type { RefObject } from 'react'
import { motion } from 'motion/react'

interface MusicPlayerProps {
  audioRef: RefObject<HTMLAudioElement | null>
  playing: boolean
  muted: boolean
  onTogglePlay: () => void
  onToggleMute: () => void
}

/** Floating play/pause and mute/unmute controls for the background wedding song. */
export default function MusicPlayer({
  audioRef,
  playing,
  muted,
  onTogglePlay,
  onToggleMute,
}: MusicPlayerProps) {
  return (
    <motion.div
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-gold/45 bg-ivory/90 p-1.5 shadow-[0_12px_28px_-10px_rgba(120,80,10,0.35)] backdrop-blur-md lg:right-8 lg:top-7"
      role="region"
      aria-label="Background music controls"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={playing ? 'Pause Kesariya' : 'Play Kesariya'}
        className="flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#B98A36] via-[#D9AE55] to-[#A97B2C] px-3.5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-transform active:scale-95"
      >
        {playing ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M8 5.14v14l11-7-11-7z" />
          </svg>
        )}
        <span>{playing ? 'Pause' : 'Play'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        title={muted ? 'Unmute' : 'Mute'}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-brown transition-colors hover:bg-cream active:scale-95"
      >
        {muted ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-saffron"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}
      </button>

      <audio ref={audioRef} src="/kesariya.mp3" loop preload="auto" className="hidden" />
    </motion.div>
  )
}
