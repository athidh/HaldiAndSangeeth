import { useEffect, useState } from 'react'

/** Desktop layout starts at 1400px (matches --breakpoint-lg in index.css). */
export const DESKTOP_QUERY = '(min-width: 1400px)'

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

export const useIsDesktop = () => useMedia(DESKTOP_QUERY)
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
