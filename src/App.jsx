import React, { useState, useEffect } from 'react'
import './App.css'

// Layout & Section Components
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PersonalInfo from './components/PersonalInfo'
import Education from './components/Education'
import Skills from './components/Skills'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Modals & Overlays
import CertificateModal from './components/CertificateModal'

// Data & Hooks
import { navItems } from './data/portfolioData'
import { useScrollSpy } from './hooks/useScrollSpy'

/**
 * Main Application Component
 * Renders the top navigation, all portfolio sections in sequence,
 * the footer, and handles global modal states (e.g. certificate modal).
 */
export default function App() {
  const [activeNav, setActiveNav] = useScrollSpy(navItems)
  const [activeCert, setActiveCert] = useState(null)

  // Ensure body scroll is unlocked on initial page load
  useEffect(() => {
    document.body.style.removeProperty('overflow')
    document.body.style.removeProperty('overflow-y')
    document.body.style.overflow = ''
  }, [])

  return (
    <div className="min-h-screen bg-[#f5f8ff] text-slate-800 antialiased selection:bg-blue-200 selection:text-blue-950">
      {/* Sticky Header Navigation */}
      <Navbar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Main Portfolio Content */}
      <main className="pt-[65px]">
        <Hero />
        <About />
        <PersonalInfo />
        <Education onOpenCert={setActiveCert} />
        <Skills />
        <TechStack />
        <Projects />
        <Experience />
        <Certifications onOpenCert={setActiveCert} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Full Certificate Detail Modal */}
      {activeCert && (
        <CertificateModal
          certificate={activeCert}
          onClose={() => setActiveCert(null)}
        />
      )}
    </div>
  )
}
