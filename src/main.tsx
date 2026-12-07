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

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
