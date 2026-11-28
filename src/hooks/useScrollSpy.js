import { useState, useEffect } from 'react'

/**
 * Custom hook to detect the currently active section in the viewport
 * based on scroll position (Scrollspy).
 *
 * @param {Array<[string, string]>} navItems - List of navigation tuples [label, sectionId]
 * @param {number} offset - Pixel offset from the top to trigger section change
 * @returns {[string, (id: string) => void]} Current active section id and setter
 */
export function useScrollSpy(navItems, offset = 160) {
  const [activeNav, setActiveNav] = useState('home')

  useEffect(() => {
    const sectionIds = navItems.map(([, id]) => id)

    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const element = document.getElementById(id)
        if (element && scrollPosition >= element.offsetTop) {
          setActiveNav((prev) => (prev !== id ? id : prev))
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navItems, offset])

  return [activeNav, setActiveNav]
}
