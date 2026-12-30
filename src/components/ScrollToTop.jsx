import React, { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

/**
 * ScrollToTop Component
 * Floating button that appears after scrolling down and smoothly returns to the top.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`scroll-top-fab ${visible ? 'scroll-top-fab-visible' : ''}`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
