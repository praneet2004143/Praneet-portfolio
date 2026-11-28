import React, { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navItems, personalInfo } from '../data/portfolioData'
import '../styles/Navbar.css'

/**
 * Navbar Component
 * Renders the responsive desktop navigation bar and a mobile slide-out drawer,
 * including brand emblem, quick jump links, resume download, and contact CTA.
 *
 * @param {{ activeNav: string, setActiveNav: (id: string) => void }} props
 */
export default function Navbar({ activeNav, setActiveNav }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  // Navigate to section and close mobile menu
  const handleNavClick = (id) => {
    setActiveNav(id)
    setMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Close mobile drawer when pressing the Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  // Prevent background body scroll when mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.removeProperty('overflow')
    }
    return () => {
      document.body.style.removeProperty('overflow')
    }
  }, [menuOpen])

  // Get brand initial letter (e.g. "P" for Praneet)
  const brandInitial = personalInfo.name?.charAt(0) || 'P'

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-40 border-b border-blue-100/80 bg-white/95 backdrop-blur-xl transition-all"
      >
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Menu Hamburger & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 active:scale-95 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('home')
              }}
              className="group flex items-center gap-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-sm font-black text-white shadow-md shadow-blue-950/15 transition-transform group-hover:scale-105">
                {brandInitial}
              </span>
              <span>
                <span className="block text-sm font-extrabold text-slate-900 group-hover:text-brand transition-colors">
                  {personalInfo.name}
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  {personalInfo.subheadline}
                </span>
              </span>
            </a>
          </div>

          {/* Right: Quick Action Button */}
          <div className="flex items-center gap-2">
            <a className="btn-primary !px-4 !py-2 text-xs" href="#contact">
              Hire Me <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer & Backdrop */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 h-screen h-[100dvh]">
          {/* Backdrop Overlay */}
          <div
            className="mobile-drawer-overlay"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Sidebar */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
            className="mobile-drawer"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-sm font-black text-white shadow-md shadow-blue-950/15">
                  {brandInitial}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-extrabold text-slate-900 truncate">
                    {personalInfo.name}
                  </span>
                  <span className="block text-[11px] font-medium text-slate-500 truncate">
                    {personalInfo.subheadline}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close navigation drawer"
                onClick={() => setMenuOpen(false)}
                className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="mobile-drawer-nav no-scrollbar space-y-1">
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(id)
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-all ${
                    activeNav === id
                      ? 'bg-blue-50 text-brand shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-brand'
                  }`}
                >
                  <span>{label}</span>
                  {activeNav === id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  )}
                </a>
              ))}
            </nav>

            {/* Drawer Footer Actions */}
            <div className="mobile-drawer-footer shrink-0 space-y-2">
              <a
                href={personalInfo.resumeUrl}
                download="Praneet_Resume.pdf"
                className="btn-secondary flex w-full items-center justify-center gap-2 !py-2.5 !text-xs font-bold"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('contact')
                }}
                className="btn-primary flex w-full items-center justify-center gap-2 !py-2.5 !text-xs font-bold"
              >
                Hire Me <ArrowUpRight size={14} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
