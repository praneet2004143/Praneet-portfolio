import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import '../styles/Footer.css'

/**
 * Footer Component
 * Displays copyright notice, author attribution, and smooth "Back to top" link.
 */
export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-blue-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 lg:px-8">
        {/* Brand Name */}


        {/* Copyright & Tech Stack Mention */}
        <p className="text-xs text-slate-500 font-medium">
          Designed & built with React and CSS · © 2026 Praneet R
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-blue-800 transition-colors"
        >
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  )
}
