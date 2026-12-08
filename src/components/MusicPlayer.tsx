import type { RefObject } from 'react'
import { motion } from 'motion/react'

interface MusicPlayerProps {
  audioRef: RefObject<HTMLAudioElement | null>
  muted: boolean
  onToggleMute: () => void
}

/** Minimal floating round mute/unmute button fixed in the top-right corner. */
export default function MusicPlayer({ audioRef, muted, onToggleMute }: MusicPlayerProps) {
  return (
    <>
      <motion.button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        title={muted ? 'Unmute' : 'Mute'}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="fixed right-4 top-4 z-50 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-ivory/85 text-brown shadow-[0_6px_16px_-6px_rgba(120,80,10,0.35)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95 lg:right-6 lg:top-6 lg:h-9 lg:w-9"
      >
        {muted ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 text-saffron lg:h-4 lg:w-4"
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
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 lg:h-4 lg:w-4"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </motion.button>
      <audio ref={audioRef} src="/kesariya.mp3" loop preload="auto" className="hidden" />
    </>
  )
}
