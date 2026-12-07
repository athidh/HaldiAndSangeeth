import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'
import App from './App.tsx'

// On phones the address bar shows/hides while scrolling, which fires a resize. Without this,
// every scroll animation re-measures the whole page mid-scroll and the scroll stutters.
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

// Always open at the very top, behind the closed doors. Browsers otherwise jump back to where the
// visitor was last time (or to a #link), and the page then visibly scrolls up after "Open the invitation".
ScrollTrigger.clearScrollMemory('manual')
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
if (!new URLSearchParams(location.search).has('skip')) {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  window.scrollTo(0, 0)
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
