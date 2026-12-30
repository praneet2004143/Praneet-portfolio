import React, { useState, useEffect } from 'react'
import { personalInfo } from '../data/portfolioData'

const SESSION_KEY = 'praneet_intro_seen'

function getLoadingSentence(progress) {
  if (progress < 35) return 'Initializing portfolio...'
  if (progress < 70) return 'Loading projects & skills...'
  if (progress < 100) return 'Preparing experience & credentials...'
  return 'Ready!'
}

/**
 * Preloader Component (Glassmorphic Emblem & Top-to-Bottom Reveal)
 * - Gates exit on actual document fonts + hero avatar readiness (with a 1.8s failsafe cap)
 * - Shortens duration on repeat visits within the same session
 * - Honors prefers-reduced-motion
 */
export default function Preloader({ onReveal }) {
  const [progress, setProgress] = useState(0)
  const [isCardExiting, setIsCardExiting] = useState(false)
  const [isCurtainExiting, setIsCurtainExiting] = useState(false)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setProgress(100)
      setIsCardExiting(true)
      setIsCurtainExiting(true)
      onReveal?.()
      const t = setTimeout(() => setIsDone(true), 160)
      return () => clearTimeout(t)
    }

    const alreadySeen =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem(SESSION_KEY) === '1'

    const minDuration = alreadySeen ? 420 : 1250
    const maxFailsafe = 1800
    const startTime = performance.now()
    let assetsReady = false
    let rafId = null
    let cardTimer = null
    let curtainTimer = null
    let revealTimer = null
    let doneTimer = null

    document.body.style.overflow = 'hidden'

    // Preload critical fonts & hero portrait
    const fontPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve()

    const avatarPromise = new Promise((resolve) => {
      const img = new Image()
      img.onload = resolve
      img.onerror = resolve
      img.src = personalInfo.avatarUrl || '/praneet.jpg'
    })

    Promise.all([fontPromise, avatarPromise]).then(() => {
      assetsReady = true
    })

    const finishLoading = () => {
      setProgress(100)
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage restrictions
      }
      // 1. Fade out center card completely while curtain stays closed
      cardTimer = setTimeout(() => {
        setIsCardExiting(true)
        // 2. Once card is gone, open curtain top-to-bottom
        curtainTimer = setTimeout(() => {
          setIsCurtainExiting(true)
          document.body.style.removeProperty('overflow')
          // 3. Trigger staggered Hero reveal once curtain clears
          revealTimer = setTimeout(() => {
            onReveal?.()
          }, 320)
          doneTimer = setTimeout(() => {
            setIsDone(true)
          }, 580)
        }, 240)
      }, 160)
    }

    const tick = (now) => {
      const elapsed = Math.max(0, now - startTime)
      const timeRatio = Math.max(0, Math.min(elapsed / minDuration, 1))

      if (elapsed >= maxFailsafe || (timeRatio >= 1 && assetsReady)) {
        finishLoading()
        return
      }

      // Smoothly ease progress toward 92% until assets are ready
      const targetCap = assetsReady ? 100 : 92
      const eased = 1 - Math.pow(1 - timeRatio, 3)
      const nextProgress = Math.max(0, Math.min(Math.round(eased * targetCap), targetCap))
      setProgress(nextProgress)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (cardTimer) clearTimeout(cardTimer)
      if (curtainTimer) clearTimeout(curtainTimer)
      if (revealTimer) clearTimeout(revealTimer)
      if (doneTimer) clearTimeout(doneTimer)
      document.body.style.removeProperty('overflow')
    }
  }, [])

  if (isDone) return null

  return (
    <div
      className={`preloader-root ${isCardExiting ? 'preloader-card-exiting' : ''} ${isCurtainExiting ? 'preloader-curtain-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Top-to-Bottom Reveal Curtain */}
      <div className="preloader-curtain-vertical" aria-hidden="true" />

      {/* Center Glassmorphic Emblem Card */}
      <div className="preloader-card">
        <div className="preloader-emblem-wrap" aria-hidden="true">
          <svg className="preloader-orbit-svg" viewBox="0 0 80 80" fill="none">
            <circle
              cx="40"
              cy="40"
              r="36"
              stroke="rgba(37, 99, 235, 0.16)"
              strokeWidth="2"
            />
            <circle
              cx="40"
              cy="40"
              r="36"
              stroke="url(#preloaderGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="68 160"
            />
            <defs>
              <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
          </svg>
          <div className="preloader-emblem-badge">
            <span>{personalInfo.shortName || 'PR'}</span>
          </div>
        </div>

        <p className="preloader-name">{personalInfo.name}</p>
        <p className="preloader-role">{personalInfo.headline}</p>
        <p className="preloader-status-text">{getLoadingSentence(progress)}</p>

        <div className="preloader-progress-wrap">
          <div className="preloader-bar-track">
            <div
              className="preloader-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="preloader-percent">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
