/**
 * Scroll Utility Functions
 * Helper utilities for viewport scrolling and boundary checks.
 * Mirrors the utility layer in LMS Frontend (e.g. dateUtils.js, avatarUtils.js).
 */

/**
 * Smoothly scrolls to an element by its HTML ID
 * @param {string} id - Target DOM element ID
 */
export function scrollToElement(id) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

/**
 * Checks if a scrollable container can scroll left or right
 * @param {HTMLElement} container
 * @returns {{ canScrollLeft: boolean, canScrollRight: boolean }}
 */
export function calculateScrollBounds(container) {
  if (!container) return { canScrollLeft: false, canScrollRight: false }
  const { scrollLeft, scrollWidth, clientWidth } = container
  return {
    canScrollLeft: scrollLeft > 10,
    canScrollRight: scrollLeft + clientWidth < scrollWidth - 10,
  }
}
