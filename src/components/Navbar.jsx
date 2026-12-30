import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowDownToLine } from 'lucide-react'
import { navItems, personalInfo } from '../data/portfolioData'

// Primary top-level links displayed in the desktop header bar
const desktopNavItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

// Map sub-sections to their parent desktop nav item for accurate active highlighting
const sectionToDesktopNav = {
  'personal-info': 'about',
  'tech-stack': 'skills',
}

/**
 * Navbar Component
 * Clean, responsive blue-and-white navigation bar with desktop inline links,
 * active section highlighting, accessible Resume CTA, and mobile slide-out drawer.
 */
export default function Navbar({ activeNav, onNavClick }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const activeDesktopId = sectionToDesktopNav[activeNav] || activeNav

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (mobileNavOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.removeProperty('overflow')
    }
    return () => {
      document.body.style.removeProperty('overflow')
    }
  }, [mobileNavOpen])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMobileNavOpen(false)
    onNavClick(id)
  }

  return (
    <>
      <header className="navbar-header">
        <div className="navbar-inner">
          {/* Left: Mobile/Tablet Hamburger Toggle & Brand Name */}
          <div className="navbar-left">
            <button
              type="button"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              className="navbar-toggle-btn"
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="navbar-brand"
            >
              <span className="navbar-brand-name">
                {personalInfo.name}
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="navbar-desktop-nav">
            {desktopNavItems.map(([label, id]) => {
              const isActive = activeDesktopId === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, id)}
                  className={`navbar-link ${isActive ? 'navbar-link-active' : ''}`}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          {/* Right: Accessible Download Resume CTA */}
          <div className="navbar-right">
            <a
              href={personalInfo.resumeUrl}
              download="Praneet_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary navbar-resume-btn"
            >
              <ArrowDownToLine size={14} />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-out Navigation Drawer */}
      {mobileNavOpen && (
        <div className="mobile-drawer-root">
          <div
            className="mobile-drawer-overlay"
            aria-hidden="true"
            onClick={() => setMobileNavOpen(false)}
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
            className="mobile-drawer"
          >
            <div className="mobile-drawer-header">
              <span className="drawer-brand-name">
                {personalInfo.name}
              </span>
              <button
                type="button"
                aria-label="Close navigation drawer"
                onClick={() => setMobileNavOpen(false)}
                className="drawer-close-btn"
              >
                <X size={18} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mobile-drawer-nav no-scrollbar">
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={activeNav === id ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, id)}
                  className={`drawer-nav-item ${activeNav === id ? 'drawer-nav-item-active' : ''}`}
                >
                  <span>{label}</span>
                  {activeNav === id && <span className="drawer-active-dot" />}
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-footer">
              <a
                href={personalInfo.resumeUrl}
                download="Praneet_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary drawer-action-btn"
              >
                <ArrowDownToLine size={14} />
                <span>Download Resume</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
