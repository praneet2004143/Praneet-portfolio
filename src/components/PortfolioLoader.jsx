import React, { useState, useEffect, useRef } from 'react'
import { personalInfo } from '../data/portfolioData'
import '../css/PortfolioLoader.css'

const BACKGROUND_PARTICLES = [
  { top: '12%', left: '20%', size: 6, delay: '0s', duration: '5.5s' },
  { top: '24%', left: '12%', size: 4, delay: '0.8s', duration: '6.2s' },
  { top: '18%', right: '18%', size: 5, delay: '0.4s', duration: '5.8s' },
  { top: '42%', left: '8%', size: 4, delay: '1.2s', duration: '6.5s' },
  { top: '48%', right: '10%', size: 6, delay: '0.6s', duration: '5.2s' },
  { top: '72%', left: '16%', size: 5, delay: '1.5s', duration: '6.0s' },
  { top: '78%', right: '20%', size: 4, delay: '0.9s', duration: '5.6s' },
  { top: '86%', left: '26%', size: 6, delay: '0.2s', duration: '6.4s' },
  { top: '84%', right: '28%', size: 5, delay: '1.1s', duration: '5.4s' },
]

const PRELOAD_IMAGES = [
  personalInfo.avatarUrl || '/praneet.jpg',
  '/projects/full-stack-password-manager.jpg',
  '/projects/hospital-management-system.jpg',
  '/projects/online-voting-system.jpg',
  '/projects/smart-ai-email-reply-generator.jpg',
]

/**
 * CircuitCorner SVG Component
 * Renders diagonal 45-degree PCB circuit traces and terminal nodes
 * in the website's blue palette (#2563EB / #3B82F6 / #93C5FD).
 */
function CircuitCorner({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Faint Inner Layer */}
      <g stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.45">
        <path d="M120 0L170 50H250L310 110H380" />
        <path d="M165 0L215 50V105L275 165H340" />
        <path d="M210 0L260 50H320L370 100V160L430 220H520" />
        <path d="M260 80L315 135H385L445 195H520" />
        <path d="M295 155L350 210H415L470 265H520" />
        <circle cx="120" cy="0" r="2.5" fill="#93C5FD" stroke="none" />
        <circle cx="380" cy="110" r="3" fill="#93C5FD" stroke="none" />
        <circle cx="340" cy="165" r="3" fill="#93C5FD" stroke="none" />
        <circle cx="260" cy="80" r="3" fill="#93C5FD" stroke="none" />
        <circle cx="295" cy="155" r="3" fill="#93C5FD" stroke="none" />
      </g>

      {/* Primary Website-Blue Circuit Layer */}
      <g stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.65">
        <path d="M245 0L295 50H365L420 105V175L475 230H520" />
        <path d="M295 0L340 45H405L460 100V155" />
        <path d="M350 0L395 45V115L450 170H520" />
        <path d="M405 0L450 45H520" />
        <path d="M455 0L490 35V95" />
        <path d="M270 30H330L375 75V135" />
        <path d="M315 68L360 113H410" />
        <path d="M345 120L395 170H460L505 215" />
        <path d="M385 185L435 235H495" />
        <path d="M430 60V125L485 180" />
        <path d="M485 45V115L520 150" />
      </g>

      {/* Terminal Nodes */}
      <g fill="#2563EB" opacity="0.78">
        <circle cx="270" cy="30" r="3.6" />
        <circle cx="315" cy="68" r="3.6" />
        <circle cx="375" cy="135" r="3.4" className="circuit-node-pulse" />
        <circle cx="410" cy="113" r="3.4" />
        <circle cx="345" cy="120" r="3.6" className="circuit-node-pulse" />
        <circle cx="460" cy="155" r="3.6" />
        <circle cx="385" cy="185" r="3.4" />
        <circle cx="495" cy="235" r="3.6" className="circuit-node-pulse" />
        <circle cx="505" cy="215" r="3.4" />
        <circle cx="430" cy="60" r="3.4" />
        <circle cx="485" cy="180" r="3.4" />
        <circle cx="490" cy="95" r="3.4" />
        <circle cx="485" cy="45" r="3.2" />
      </g>
    </svg>
  )
}

/**
 * Animated SVG Human Runner
 * Lightweight vector character with CSS-animated arms, legs, and stride bounce.
 */
function RunningHuman() {
  return (
    <svg
      className="runner-svg"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse className="runner-shadow" cx="18" cy="33.5" rx="7" ry="1.6" fill="rgba(37, 99, 235, 0.22)" />

      <g className="runner-body">
        {/* Back Arm */}
        <g className="runner-arm-back">
          <path
            d="M17.5 13.5L12.5 17.5L10.5 15"
            stroke="#1D4ED8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Back Leg */}
        <g className="runner-leg-back">
          <path
            d="M17.5 21L13.5 26.5L9.5 28.5"
            stroke="#1E293B"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Torso (Blue Shirt) */}
        <path
          d="M16.5 12.2L19.5 12.6L18.4 21.4L15.4 20.8L16.5 12.2Z"
          fill="#2563EB"
        />

        {/* Head */}
        <circle cx="19.5" cy="8.2" r="2.7" fill="#F1C27D" />
        <path d="M17 7.6C17.2 5.9 18.8 5.2 20.6 5.6C21.6 5.8 22.2 6.6 22.1 7.4C20.5 7 18.6 7.1 17 7.6Z" fill="#0F172A" />

        {/* Front Leg */}
        <g className="runner-leg-front">
          <path
            d="M17.8 21L22.2 25.4L21.5 31"
            stroke="#0F172A"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Front Arm */}
        <g className="runner-arm-front">
          <path
            d="M18.4 13.5L22.8 16.5L25.4 14"
            stroke="#3B82F6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  )
}

/**
 * PortfolioLoader Component
 * Creative Technology Orbit loading screen that tracks real portfolio initialization
 * (DOM, fonts, hero portrait, and project thumbnails) and fades smoothly into the portfolio.
 */
export default function PortfolioLoader({ onReveal }) {
  const [displayProgress, setDisplayProgress] = useState(0)
  const [isFinishing, setIsFinishing] = useState(false)
  const [isFadingOut, setIsFadingOut] = useState(false)
  const [isUnmounted, setIsUnmounted] = useState(false)
  const targetProgressRef = useRef(0)
  const completedRef = useRef(false)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setDisplayProgress(100)
      setIsFadingOut(true)
      onReveal?.()
      const t = setTimeout(() => setIsUnmounted(true), 180)
      return () => clearTimeout(t)
    }

    document.body.style.overflow = 'hidden'
    let rafId = null
    let finishTimer = null
    let fadeTimer = null
    let unmountTimer = null
    const startTime = performance.now()
    let lastTime = startTime
    const minDurationMs = 2600
    const maxWaitMs = 8000

    const addProgress = (delta) => {
      targetProgressRef.current = Math.min(100, targetProgressRef.current + delta)
    }

    // Task 1: Fonts readiness (+20%)
    const fontsTask =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {}).then(() => addProgress(20))
        : Promise.resolve().then(() => addProgress(20))

    // Task 2: Preload Hero portrait (+32%) and 4 project thumbnails (4 x 12% = +48%)
    const imageTasks = PRELOAD_IMAGES.map((src, idx) => {
      const weight = idx === 0 ? 32 : 12
      return new Promise((resolve) => {
        const img = new Image()
        const done = () => {
          addProgress(weight)
          resolve()
        }
        img.onload = done
        img.onerror = done
        img.src = src
      })
    })

    Promise.all([fontsTask, ...imageTasks]).then(() => {
      targetProgressRef.current = 100
    })

    const triggerExit = () => {
      if (completedRef.current) return
      completedRef.current = true
      setDisplayProgress(100)
      setIsFinishing(true)

      finishTimer = setTimeout(() => {
        setIsFadingOut(true)
        document.body.style.removeProperty('overflow')
        fadeTimer = setTimeout(() => {
          onReveal?.()
        }, 120)
        unmountTimer = setTimeout(() => {
          setIsUnmounted(true)
        }, 520)
      }, 240)
    }

    let current = 0
    const tick = (now) => {
      const elapsed = Math.max(0, now - startTime)
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.1))
      lastTime = now

      const isTimedOut = elapsed >= maxWaitMs
      const timeCap = Math.min(100, (elapsed / minDurationMs) * 100)
      const effectiveTarget = isTimedOut
        ? 100
        : Math.min(targetProgressRef.current, timeCap)

      // Smooth frame-rate-independent interpolation
      const diff = effectiveTarget - current
      if (diff > 0) {
        const step = Math.max(diff * Math.min(1, dt * 8), dt * 16)
        current = Math.min(effectiveTarget, current + step)
      }

      if (effectiveTarget >= 100 && current >= 99.6) {
        current = 100
      }

      const rounded = Math.max(0, Math.min(100, Math.round(current)))
      setDisplayProgress(rounded)

      if (rounded >= 100 && effectiveTarget >= 100) {
        triggerExit()
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (finishTimer) clearTimeout(finishTimer)
      if (fadeTimer) clearTimeout(fadeTimer)
      if (unmountTimer) clearTimeout(unmountTimer)
      document.body.style.removeProperty('overflow')
    }
  }, [onReveal])

  if (isUnmounted) return null

  return (
    <div
      className={`portfolio-loader-root ${isFinishing ? 'loader-finishing' : ''} ${isFadingOut ? 'loader-fading-out' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Ambient Background Spheres, Circuit Traces & Floating Particles */}
      <div className="loader-ambient-layer" aria-hidden="true">
        <div className="loader-sphere loader-sphere-tr" />
        <div className="loader-sphere loader-sphere-bl" />
        <CircuitCorner className="loader-circuit-svg loader-circuit-tr" />
        <CircuitCorner className="loader-circuit-svg loader-circuit-bl" />
        {BACKGROUND_PARTICLES.map((p, i) => (
          <span
            key={i}
            className="loader-bg-particle"
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Main Center Stage */}
      <div className="loader-stage">
        {/* Central Circular White Profile Container */}
        <div className="loader-center-circle">
          {/* Animated PR Initials Ring */}
          <div className="loader-pr-wrap" aria-hidden="true">
            <svg className="loader-pr-ring" viewBox="0 0 100 100" fill="none">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="rgba(37, 99, 235, 0.14)"
                strokeWidth="3"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="url(#prRingGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="120 170"
              />
              <defs>
                <linearGradient id="prRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#93C5FD" />
                </linearGradient>
              </defs>
            </svg>
            <div className="loader-pr-inner">
              <span>{personalInfo.shortName || 'PR'}</span>
            </div>
          </div>

          <h2 className="loader-profile-name">{personalInfo.name}</h2>
          <p className="loader-profile-role">{personalInfo.headline}</p>

          {/* Subtle Divider with Centered Blue Dot */}
          <div className="loader-divider" aria-hidden="true">
            <span className="loader-divider-line" />
            <span className="loader-divider-dot" />
            <span className="loader-divider-line" />
          </div>

          {/* Runner Track + Progress Bar + Percentage */}
          <div className="loader-progress-section">
            <div className="loader-bar-column">
              <div className="loader-runner-lane">
                <div
                  className="loader-runner-pos"
                  style={{ left: `${displayProgress}%` }}
                >
                  <RunningHuman />
                </div>
              </div>
              <div className="loader-bar-track">
                <div
                  className="loader-bar-fill"
                  style={{ transform: `scaleX(${displayProgress / 100})` }}
                />
              </div>
            </div>
            <span className="loader-percent-label">{displayProgress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Welcome Pill */}
      <div className="loader-welcome-pill">
        <span>Welcome to my portfolio</span>
        <span className="loader-welcome-heart" aria-hidden="true">♥</span>
      </div>
    </div>
  )
}
