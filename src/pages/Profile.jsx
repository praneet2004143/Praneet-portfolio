import React, { useState, useEffect } from 'react'
import '../css/Profile.css'

// Featured Projects Carousel Component & Modals
import FeaturedProjects from '../components/FeaturedProjects'
import CertificateModal from '../components/CertificateModal'
import { TechIcon } from '../components/TechIcons'
import SectionHeading from '../components/SectionHeading'

// Data
import {
  navItems,
  personalInfo,
  skills,
  stack,
  education,
  educationList,
  experience,
  achievements,
  certificates,
} from '../data/portfolioData'

// Icons
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ArrowDownToLine,
  Mail,
  Github,
  Linkedin,
  Code2,
  Sparkles,
  User,
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  School,
  Zap,
  IdCard,
  MapPin,
  Award,
  MonitorSmartphone,
  Terminal,
  Database,
  Wrench,
  Boxes,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  MessageSquare,
  ExternalLink,
} from 'lucide-react'

// Icon mapping helpers
const STAT_ICONS = [BriefcaseBusiness, Code2, GraduationCap, Zap]
const SKILL_ICON_MAP = {
  MonitorSmartphone,
  Terminal,
  Database,
  Wrench,
}
const ACHIEVEMENT_ICONS = {
  BriefcaseBusiness,
  Award,
  GraduationCap,
}
const EDU_ICON_MAP = {
  GraduationCap,
  BookOpen,
  School,
}

/**
 * Profile Page Component
 * Master page component matching reference architecture:
 * - 100% semantic class names
 * - Direct coordinate for all portfolio sections
 * - Mobile drawer navigation state & keyboard shortcuts
 * - Certificate modal inspection dialog
 * - Scroll-to-top button
 * - Zero layout changes: exact light-blue responsive theme preserved
 */
export default function Profile() {
  const [activeNav, setActiveNav] = useState('home')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeCert, setActiveCert] = useState(null)

  // Typewriter animation for hero subtitle matching reference video
  const typingRoles = personalInfo.roles || ['Full Stack Developer', 'Java Developer']
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState(typingRoles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = typingRoles[roleIndex]
    let timeout

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % typingRoles.length)
      timeout = setTimeout(() => {}, 350)
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText((prev) => prev.slice(0, -1))
      }, 45)
    } else {
      timeout = setTimeout(() => {
        setDisplayText((prev) => currentRole.slice(0, prev.length + 1))
      }, 90)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex, typingRoles])

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Scroll listener for activeNav scroll spy
  useEffect(() => {
    const handleScroll = () => {
      // ScrollSpy: identify which section is currently in view
      const scrollPosition = window.scrollY + 140
      for (let i = navItems.length - 1; i >= 0; i--) {
        const [, id] = navItems[i]
        const section = document.getElementById(id)
        if (section) {
          const top = section.offsetTop
          if (scrollPosition >= top) {
            setActiveNav(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keyboard navigation & accessibility (Escape to close modals/menus)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false)
        setActiveCert(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Body scroll locking when drawer or modal is open
  useEffect(() => {
    if (mobileNavOpen || activeCert) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.removeProperty('overflow')
    }
    return () => {
      document.body.style.removeProperty('overflow')
    }
  }, [mobileNavOpen, activeCert])

  // Navigate smoothly to section
  const handleNavClick = (id) => {
    setActiveNav(id)
    setMobileNavOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Scroll to top
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Handle contact form submission
  const handleContactChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY'

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
          subject: `New Portfolio Message from ${formData.name}`,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setErrorMessage('Network error. Please check your connection or email directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleContactReset = () => {
    setIsSubmitted(false)
    setErrorMessage('')
  }

  // Course completion certificate for education section
  const courseCompletionCert =
    certificates.find((c) => c.id?.includes('CC')) || certificates[0]

  // Personal Info cards
  const personalInfoCards = [
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      colorClass: 'icon-emerald',
    },
    {
      icon: GraduationCap,
      label: 'Qualification',
      value: personalInfo.qualification,
      colorClass: 'icon-purple',
    },
    {
      icon: BriefcaseBusiness,
      label: 'Primary Role',
      value: personalInfo.headline,
      colorClass: 'icon-blue',
    },
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      colorClass: 'icon-rose',
    },
  ]

  return (
    <div className="portfolio-page">
      {/* ================= SITE-WIDE BACKGROUND DECORATIONS ================= */}
      <div className="site-bg-canvas" aria-hidden="true">
        {/* Top-Left Flowing Abstract Wave */}
        <svg
          className="bg-wave-svg bg-wave-top-left"
          viewBox="0 0 600 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-tl-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="wave-tl-2" x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-tl-3" x1="20%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#DBEAFE" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L0,420 C120,440 240,360 320,260 C400,160 460,110 600,70 L600,0 Z"
            fill="url(#wave-tl-1)"
          />
          <path
            d="M0,0 L0,320 C100,340 190,260 280,180 C360,100 440,50 540,0 Z"
            fill="url(#wave-tl-2)"
          />
          <path
            d="M0,0 L0,210 C80,230 150,170 230,120 C310,70 380,25 450,0 Z"
            fill="url(#wave-tl-3)"
          />
        </svg>

        {/* Bottom-Left Flowing Wave */}
        <svg
          className="bg-wave-svg bg-wave-bottom-left"
          viewBox="0 0 650 450"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-bl-1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.38" />
              <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="wave-bl-2" x1="0%" y1="100%" x2="80%" y2="20%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,450 L0,120 C110,130 190,220 300,260 C420,310 520,290 650,380 L650,450 Z"
            fill="url(#wave-bl-1)"
          />
          <path
            d="M0,450 L0,220 C100,240 180,310 290,340 C390,370 480,340 580,450 Z"
            fill="url(#wave-bl-2)"
          />
        </svg>

        {/* Bottom-Right Flowing Wave */}
        <svg
          className="bg-wave-svg bg-wave-bottom-right"
          viewBox="0 0 680 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-br-1" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-br-2" x1="100%" y1="80%" x2="20%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-br-3" x1="100%" y1="100%" x2="40%" y2="20%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M680,480 L180,480 C260,390 360,380 460,320 C540,270 600,190 680,100 Z"
            fill="url(#wave-br-1)"
          />
          <path
            d="M680,480 L290,480 C360,420 440,410 520,360 C590,320 630,260 680,190 Z"
            fill="url(#wave-br-2)"
          />
          <path
            d="M680,480 L420,480 C480,440 540,430 590,390 C640,360 660,320 680,280 Z"
            fill="url(#wave-br-3)"
          />
        </svg>

        {/* Mid-Section Flowing Ribbon Wave */}
        <svg
          className="bg-wave-svg bg-wave-mid-ribbon"
          viewBox="0 0 1440 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-mid-1" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0" />
              <stop offset="30%" stopColor="#93C5FD" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#60A5FA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,180 Q360,320 720,180 T1440,180 L1440,240 Q1080,380 720,240 T0,240 Z"
            fill="url(#wave-mid-1)"
          />
        </svg>

        {/* ================= AREA 1 WAVES (About Me / Personal Info / Education) ================= */}
        {/* Right Side Wave - About Me / Personal Info */}
        <svg
          className="bg-wave-svg bg-wave-about-right"
          viewBox="0 0 450 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-about-r1" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-about-r2" x1="100%" y1="20%" x2="20%" y2="90%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M450,0 C320,80 210,180 180,260 C150,340 220,410 450,480 Z"
            fill="url(#wave-about-r1)"
          />
          <path
            d="M450,60 C360,130 280,210 260,270 C240,330 300,390 450,440 Z"
            fill="url(#wave-about-r2)"
          />
        </svg>

        {/* Left Side Wave - Education Section */}
        <svg
          className="bg-wave-svg bg-wave-edu-left"
          viewBox="0 0 450 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-edu-l1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-edu-l2" x1="0%" y1="20%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 C130,70 250,170 270,250 C290,330 210,400 0,460 Z"
            fill="url(#wave-edu-l1)"
          />
          <path
            d="M0,70 C90,130 180,200 200,260 C220,320 150,380 0,420 Z"
            fill="url(#wave-edu-l2)"
          />
        </svg>

        {/* ================= AREA 2 WAVES (Skills / Tech Stack / Featured Projects) ================= */}
        {/* Left Side Wave - Skills & Tech Stack */}
        <svg
          className="bg-wave-svg bg-wave-skills-left"
          viewBox="0 0 480 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-skills-l1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.36" />
              <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-skills-l2" x1="0%" y1="20%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.4" />
              <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 C150,80 290,190 300,270 C310,350 210,420 0,480 Z"
            fill="url(#wave-skills-l1)"
          />
          <path
            d="M0,60 C100,130 210,210 220,270 C230,330 160,390 0,430 Z"
            fill="url(#wave-skills-l2)"
          />
        </svg>

        {/* Right Side Wave - Featured Projects */}
        <svg
          className="bg-wave-svg bg-wave-projects-right"
          viewBox="0 0 480 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-proj-r1" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-proj-r2" x1="100%" y1="20%" x2="15%" y2="90%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
              <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M480,0 C330,90 200,190 170,280 C140,370 230,440 480,500 Z"
            fill="url(#wave-proj-r1)"
          />
          <path
            d="M480,70 C370,140 270,220 250,290 C230,360 290,420 480,450 Z"
            fill="url(#wave-proj-r2)"
          />
        </svg>

        {/* ================= AREA 3 WAVES (Experience / Achievements / Certifications) ================= */}
        {/* Left Side Wave - Experience Section */}
        <svg
          className="bg-wave-svg bg-wave-exp-left"
          viewBox="0 0 460 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-exp-l1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.36" />
              <stop offset="60%" stopColor="#93C5FD" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-exp-l2" x1="0%" y1="20%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 C140,80 270,180 280,260 C290,340 190,410 0,480 Z"
            fill="url(#wave-exp-l1)"
          />
          <path
            d="M0,60 C100,130 200,200 210,260 C220,320 150,380 0,430 Z"
            fill="url(#wave-exp-l2)"
          />
        </svg>

        {/* Right Side Wave - Certifications Section */}
        <svg
          className="bg-wave-svg bg-wave-certs-right"
          viewBox="0 0 480 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-certs-r1" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#60A5FA" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-certs-r2" x1="100%" y1="25%" x2="20%" y2="95%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M480,0 C340,80 220,180 190,260 C160,340 240,410 480,480 Z"
            fill="url(#wave-certs-r1)"
          />
          <path
            d="M480,60 C370,130 280,210 260,270 C240,330 300,390 480,440 Z"
            fill="url(#wave-certs-r2)"
          />
        </svg>

        {/* Subtle Diagonal Gradient Glow Lines */}
        <div className="bg-diagonal-lines" />

        {/* Floating Translucent 3D Circular Spheres (Across All 3 Areas) */}
        <div className="bg-sphere bg-sphere-hero-large" />
        <div className="bg-sphere bg-sphere-hero-small" />
        <div className="bg-sphere bg-sphere-about-right" />
        <div className="bg-sphere bg-sphere-edu-left" />
        <div className="bg-sphere bg-sphere-skills-left" />
        <div className="bg-sphere bg-sphere-projects-right" />
        <div className="bg-sphere bg-sphere-exp-left" />
        <div className="bg-sphere bg-sphere-certs-right" />
        <div className="bg-sphere bg-sphere-bottom-left" />

        {/* Dotted Grid Pattern Matrix Blocks (Across All 3 Areas) */}
        <div className="bg-dot-grid bg-dots-top-left" />
        <div className="bg-dot-grid bg-dots-hero-right" />
        <div className="bg-dot-grid bg-dots-hero-bottom" />
        <div className="bg-dot-grid bg-dots-about-right" />
        <div className="bg-dot-grid bg-dots-edu-left" />
        <div className="bg-dot-grid bg-dots-skills-left" />
        <div className="bg-dot-grid bg-dots-projects-right" />
        <div className="bg-dot-grid bg-dots-exp-left" />
        <div className="bg-dot-grid bg-dots-exp-right" />
        <div className="bg-dot-grid bg-dots-certs-right" />
        <div className="bg-dot-grid bg-dots-contact" />

        {/* Developer-Themed Decorative Symbols (Distributed Across All 3 Areas) */}
        <div className="bg-dev-symbol bg-symbol-code-top" aria-hidden="true">&lt;/&gt;</div>
        <div className="bg-dev-symbol bg-symbol-braces-about" aria-hidden="true">&#123;&nbsp;&#125;</div>
        <div className="bg-dev-symbol bg-symbol-code-skills" aria-hidden="true">&lt;/&gt;</div>
        <div className="bg-dev-symbol bg-symbol-tag-projects" aria-hidden="true">/&gt;</div>
        <div className="bg-dev-symbol bg-symbol-braces-exp" aria-hidden="true">&#123;&nbsp;&#125;</div>
        <div className="bg-dev-symbol bg-symbol-code-certs" aria-hidden="true">&lt;/&gt;</div>
      </div>

      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      {/* ================= HEADER / NAVBAR ================= */}
      <header className="navbar-header">
        <div className="navbar-inner">
          {/* Left: Hamburger Toggle & Brand Logo (25px non-clickable) */}
          <div className="navbar-left">
            <button
              type="button"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              className="navbar-toggle-btn"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="navbar-brand">
              <span className="navbar-brand-name">
                {personalInfo.name}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE NAVIGATION DRAWER ================= */}
      {mobileNavOpen && (
        <div className="mobile-drawer-root">
          {/* Backdrop Overlay */}
          <div
            className="mobile-drawer-overlay"
            aria-hidden="true"
            onClick={() => setMobileNavOpen(false)}
          />

          {/* Drawer Sidebar */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
            className="mobile-drawer"
          >
            {/* Drawer Header */}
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

            {/* Navigation Links */}
            <nav className="mobile-drawer-nav no-scrollbar">
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(id)
                  }}
                  className={`drawer-nav-item ${activeNav === id ? 'drawer-nav-item-active' : ''
                    }`}
                >
                  <span>{label}</span>
                  {activeNav === id && (
                    <span className="drawer-active-dot" />
                  )}
                </a>
              ))}
            </nav>

            {/* Drawer Footer Actions */}
            <div className="mobile-drawer-footer">
              <a
                href={personalInfo.resumeUrl}
                download="Praneet_Resume.pdf"
                className="btn-secondary drawer-action-btn"
              >
                Download Resume
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <main id="main-content" className="main-content">
        {/* ================= HERO ================= */}
        <section id="home" className="hero-section hero-bg">
          <div className="hero-container">
            {/* Left Column: Introduction & Primary CTAs */}
            <div className="hero-content">
              <p className="hero-eyebrow">
                Hello, I'm
              </p>

              <h1 className="hero-title">
                Praneet <span className="hero-highlight">R</span>
              </h1>

              <h2 className="hero-subtitle">
                <span>{displayText}</span>
                <span className="typewriter-cursor" aria-hidden="true">|</span>
              </h2>

              <p className="hero-bio">
                {personalInfo.bio}
              </p>

              {/* Action CTAs */}
              <div className="hero-action-buttons">
                <a
                  href="#projects"
                  className="btn-primary hero-cta-btn"
                >
                  <span className="hero-btn-prefix">View </span>Projects <ArrowRight size={14} className="hero-cta-icon" />
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Praneet_Resume.pdf"
                  className="btn-secondary hero-cta-btn"
                >
                  <ArrowDownToLine size={14} className="hero-cta-icon" /> <span className="hero-btn-prefix">Download </span>Resume
                </a>
                <a
                  href="#contact"
                  className="btn-secondary hero-cta-btn"
                >
                  Contact<span className="hero-btn-prefix"> Me</span> <Mail size={14} className="hero-cta-icon" />
                </a>
              </div>

              {/* Social Profiles */}
              <div className="hero-social-links">
                <a
                  aria-label="GitHub Profile"
                  className="social-btn"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} />
                </a>
                <a
                  aria-label="LinkedIn Profile"
                  className="social-btn"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  aria-label="Direct Email"
                  className="social-btn"
                  href={`mailto:${personalInfo.email}`}
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Right Column: Profile Portrait Visual Card */}
            <div className="hero-visual-col">
              <div className="hero-decorative-frame" />
              <div className="hero-decorative-glow" />

              <div className="hero-portrait-card">
                <div className="hero-portrait-inner">
                  {/* Profile Avatar Image */}
                  <div className="hero-avatar-frame">
                    <img
                      src={personalInfo.avatarUrl || '/praneet.jpg'}
                      alt={personalInfo.name}
                      className="hero-avatar-img"
                    />
                    <span className="hero-avatar-sparkle">
                      <Sparkles size={14} />
                    </span>
                  </div>

                  <p className="hero-card-name">
                    {personalInfo.name}
                  </p>
                  <p className="hero-card-tagline">
                    React · Node.js · Databases
                  </p>

                  {/* Roles Badges */}
                  <div className="hero-card-roles">
                    <span className="role-pill-intern">
                      Full Stack Intern
                    </span>
                    <span className="role-pill-degree">
                      B.E. CSE
                    </span>
                  </div>

                  <div className="hero-company-badge">
                    <p className="hero-company-text">
                      Emergere Computing Solutions Pvt Ltd
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Technology Badge - Centered on bottom border in mobile view */}
              <div className="hero-floating-badge">
                <span className="floating-badge-icon">
                  <Code2 size={20} />
                </span>
                <span className="floating-badge-text">
                  <span className="badge-title">
                    Full Stack
                  </span>
                  <span className="badge-subtitle">
                    Web Development
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ME ================= */}
        <section id="about" className="about-section section-wrap">
          <SectionHeading
            icon={User}
            title="About Me"
          />

          {/* Unified Container Card matching Image 2 */}
          <div className="about-panel panel">
            {/* Left: Biography Narrative */}
            <div className="about-content-col">
              <div className="about-paragraphs">
                {personalInfo.about.map((paragraph, index) => (
                  <p key={index} className="about-bio-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Right: Key Metric Statistics */}
            <div className="about-stats-col">
              {personalInfo.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="about-stat-card card-hover"
                >
                  <span className="about-stat-value">
                    {stat.value}
                  </span>
                  <span className="about-stat-label">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PERSONAL INFORMATION ================= */}
        <section id="personal-info" className="personal-info-section section-wrap">
          <SectionHeading
            icon={IdCard}
            title="Personal Information"
          />

          <div className="personal-info-grid">
            {personalInfoCards.map((item) => (
              <div
                key={item.label}
                className="personal-info-card panel card-hover"
              >
                <span className={`personal-info-icon-box ${item.colorClass}`}>
                  <item.icon size={20} />
                </span>
                <div className="personal-info-content">
                  <span className="personal-info-label">
                    {item.label}
                  </span>
                  <span className="personal-info-value">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="education-section section-wrap">
          <SectionHeading
            icon={GraduationCap}
            title="Education"
          />

          <div className="education-timeline">
            {educationList.map((item) => {
              const IconComp = EDU_ICON_MAP[item.iconName] || GraduationCap
              return (
                <div key={item.id} className="education-timeline-item">
                  <div className="education-timeline-marker">
                    <IconComp size={18} />
                  </div>

                  <div className="education-timeline-card panel card-hover">
                    <div className="education-card-main">
                      <div className="education-card-header-mobile">
                        <div className="education-card-period">{item.period}</div>
                        <div className="education-score-box education-score-box-mobile">
                          <span className="education-score-value">{item.score}</span>
                          {item.scoreLabel && (
                            <span className="education-score-label">{item.scoreLabel}</span>
                          )}
                        </div>
                      </div>
                      <div className="education-card-period education-period-desktop">{item.period}</div>
                      <h3 className="education-degree-title">{item.degree}</h3>
                      <p className="education-institution">{item.institution}</p>

                      {item.hasCertificate && (
                        <div className="education-card-extras">
                          <button
                            type="button"
                            onClick={() => setActiveCert(courseCompletionCert)}
                            className="btn-primary education-cert-btn"
                          >
                            <Award size={14} className="cert-btn-icon" />
                            <span>Course Completion Certificate</span>
                          </button>
                          {item.finalYearProject && (
                            <span className="education-project-pill">
                              <span className="project-eyebrow-dot" />
                              <span className="font-bold">Project:</span> {item.finalYearProject}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="education-score-box education-score-box-desktop">
                      <span className="education-score-value">{item.score}</span>
                      {item.scoreLabel && (
                        <span className="education-score-label">{item.scoreLabel}</span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ================= TECHNICAL SKILLS ================= */}
        <section id="skills" className="skills-section section-wrap">
          <SectionHeading
            icon={Code2}
            title="My Skills"
          />

          <div className="skills-grid">
            {skills.map((skillGroup) => {
              const IconComponent = SKILL_ICON_MAP[skillGroup.iconName] || Terminal
              return (
                <div
                  key={skillGroup.title}
                  className="skill-card panel card-hover"
                >
                  <div className="skill-card-header">
                    <div className={`skill-icon-box ${skillGroup.colorClass || ''}`}>
                      <IconComponent size={22} />
                    </div>
                    <div className="skill-title-block">
                      <h3 className="skill-card-title">
                        {skillGroup.title}
                      </h3>
                      <p className="skill-card-subtitle">
                        {skillGroup.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="skill-tags-row">
                    {skillGroup.tags.map((tag) => (
                      <span key={tag} className="tag tag-blue skill-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ================= TECH STACK ================= */}
        <section id="tech-stack" className="tech-stack-section section-wrap">
          <SectionHeading
            icon={Boxes}
            title="My Tech Stack"
          />

          <div className="tech-stack-grid">
            {stack.map((item) => (
              <div
                key={item.name}
                className="tech-stack-item panel card-hover group"
              >
                <span className={`tech-stack-icon-box ${item.color}`}>
                  <TechIcon name={item.name} className="tech-icon-svg" />
                </span>
                <span className="tech-item-name">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <FeaturedProjects />

        {/* ================= EXPERIENCE ================= */}
        <section id="experience" className="experience-section section-wrap">
          <SectionHeading
            icon={BriefcaseBusiness}
            title="Experience"
          />

          {/* Internship Cards */}
          <div className="experience-cards-list">
            {experience.map((exp) => (
              <div key={exp.role} className="experience-card panel">
                <div className="experience-grid">
                  {/* Role, Company & Status */}
                  <div className="experience-meta-col">
                    <div className={`experience-icon-box ${exp.colorClass || 'experience-icon-indigo'}`}>
                      <BriefcaseBusiness size={22} />
                    </div>
                    <h3 className="experience-role-title">
                      {exp.role}
                    </h3>
                    <p className="experience-company-title">
                      {exp.company}
                    </p>
                    <div className="experience-badge-row">
                      <span className="experience-date-badge">
                        {exp.date}
                      </span>
                      <span className="experience-status-badge">
                        {exp.status}
                      </span>
                    </div>
                  </div>

                  {/* Description & Applied Technologies */}
                  <div className="experience-detail-col">
                    <p className="experience-desc">
                      {exp.description}
                    </p>
                    <p className="applied-tech-heading">
                      Applied Technologies
                    </p>
                    <div className="applied-tech-tags">
                      {exp.tags.map((tag) => (
                        <span className="tag tag-blue" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements & Milestones Timeline */}
          <div className="achievements-wrap">
            <h3 className="achievements-header-title">
              <img src="/trophy.png" alt="Achievements" className="achievements-header-icon" /> Achievements & Milestones
            </h3>
            <div className="section-heading-line" aria-hidden="true" style={{ marginBottom: '20px' }} />

            <div className="achievements-timeline">
              {achievements.map((item) => {
                const IconComp = ACHIEVEMENT_ICONS[item.iconName] || Award
                return (
                  <div key={item.title} className="timeline-item">
                    <div className="timeline-marker-box">
                      <IconComp size={18} />
                    </div>
                    <div className="timeline-card-content panel card-hover">
                      <div className="timeline-header-row">
                        <h4 className="milestone-title">
                          {item.title}
                        </h4>
                        <span className="milestone-year-badge">
                          {item.year}
                        </span>
                      </div>
                      <p className="milestone-desc">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= CERTIFICATIONS ================= */}
        <section id="certifications" className="certifications-section section-wrap">
          <SectionHeading
            icon={Award}
            title="Certifications"
          />

          <div className="certifications-grid">
            {certificates.map((cert) => (
              <button
                key={cert.title}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="cert-card-button panel card-hover"
              >
                <span className={`cert-card-icon-box ${cert.color}`}>
                  <Award size={22} />
                </span>
                <span className="cert-card-info">
                  <span className="cert-card-title">
                    {cert.title}
                  </span>
                  <span className="cert-card-issuer">
                    {cert.issuer}
                  </span>
                </span>
                <ExternalLink size={16} className="cert-external-icon" />
              </button>
            ))}
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="contact-section section-wrap">
          <div className="contact-banner">
            <div className="contact-layout-grid">
              {/* Left Side: Direct Contact Details & Social Channels */}
              <div className="contact-info-col">
                <div className="contact-eyebrow">
                  Get in touch
                </div>

                <h2 className="contact-main-heading">
                  <Mail className="contact-heading-icon" size={28} />
                  <span>Let's build something <span className="contact-highlight-text">great.</span></span>
                </h2>
                <div className="section-heading-line" aria-hidden="true" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #60a5fa 65%, transparent 100%)' }} />

                <p className="contact-description">
                  Have a full-time role, internship, or collaborative software project in mind? Reach out and I'll get back to you promptly.
                </p>

                <div className="contact-links-list">
                  {/* Email Link */}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="contact-channel-link"
                  >
                    <span className="channel-icon-box">
                      <Mail size={16} />
                    </span>
                    <span className="channel-text-wrap">
                      <span className="channel-label">Email directly</span>
                      <span className="channel-value">{personalInfo.email}</span>
                    </span>
                  </a>

                  {/* LinkedIn Link */}
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-link"
                  >
                    <span className="channel-icon-box">
                      <Linkedin size={16} />
                    </span>
                    <span className="channel-text-wrap">
                      <span className="channel-label">LinkedIn Network</span>
                      <span className="channel-value">Connect on LinkedIn</span>
                    </span>
                  </a>

                  {/* GitHub Link */}
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-link"
                  >
                    <span className="channel-icon-box">
                      <Github size={16} />
                    </span>
                    <span className="channel-text-wrap">
                      <span className="channel-label">GitHub Repositories</span>
                      <span className="channel-value">Explore my GitHub</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Side: Message Form */}
              <form
                onSubmit={handleContactSubmit}
                className="contact-form-panel"
              >
                <h3 className="contact-form-title">
                  <MessageSquare className="contact-form-icon" size={20} />
                  <span>Drop me a message</span>
                </h3>
                <p className="contact-form-subheading">
                  Feel free to say hi or discuss engineering opportunities.
                </p>

                <div className="contact-fields-stack">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="e.g. Alex Smith"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="alex@company.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleContactChange}
                      className="form-input contact-textarea"
                      placeholder="Tell me about your team or project idea..."
                    />
                  </div>

                  <button
                    disabled={isSubmitting}
                    className="btn-primary contact-submit-btn"
                    type="submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={14} />
                      </>
                    )}
                  </button>

                  {/* Error Alert Banner */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="contact-alert-error"
                    >
                      <p className="alert-content">
                        <AlertCircle size={15} className="alert-icon-error" />
                        {errorMessage}
                      </p>
                    </div>
                  )}

                  {/* Submission Confirmation Banner */}
                  {isSubmitted && (
                    <div
                      role="status"
                      className="contact-alert-success"
                    >
                      <p className="alert-content">
                        <CheckCircle2 size={15} className="alert-icon-success" />
                        Thank you! Your message has been sent successfully.
                      </p>
                      <p className="alert-subtext">
                        I have received your message and will get back to you promptly.
                      </p>
                      <button
                        type="button"
                        onClick={handleContactReset}
                        className="alert-reset-btn"
                      >
                        Send another message
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer-wrap">
        <div className="footer-container">
          <p className="footer-copyright">
            Designed & built with React and CSS · © 2026 Praneet R
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollTop()
            }}
            className="footer-top-link"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>

      {/* ================= CERTIFICATE DETAIL MODAL ================= */}
      {activeCert && (
        <CertificateModal
          certificate={activeCert}
          onClose={() => setActiveCert(null)}
        />
      )}
    </div>
  )
}
