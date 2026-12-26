import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function dismissBootLoader() {
  const loader = document.getElementById('nx-boot-loader')
  if (!loader) return

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const minDisplayMs = prefersReducedMotion ? 180 : 1250
  const maxWaitMs = 3500
  const startTime = typeof performance !== 'undefined' ? performance.now() : 0
  let dismissed = false

  const hide = () => {
    if (dismissed) return
    dismissed = true
    loader.classList.add('is-exiting')
    loader.setAttribute('aria-hidden', 'true')
    window.setTimeout(() => loader.remove(), prefersReducedMotion ? 160 : 560)
  }

  const scheduleHide = () => {
    const elapsed = typeof performance !== 'undefined' ? performance.now() - startTime : minDisplayMs
    const remaining = Math.max(0, minDisplayMs - elapsed)
    window.setTimeout(() => {
      window.requestAnimationFrame(hide)
    }, remaining)
  }

  if (document.readyState === 'complete') {
    scheduleHide()
  } else {
    window.addEventListener('load', scheduleHide, { once: true })
  }

  // Safety cap so slow third-party resources never trap visitors on the loader
  window.setTimeout(hide, maxWaitMs)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

dismissBootLoader()

