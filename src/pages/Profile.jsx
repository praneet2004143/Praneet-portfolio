import React, { useState, useEffect, useRef } from 'react'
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
  Zap,
  IdCard,
  MapPin,
  CalendarDays,
  Award,
  MonitorSmartphone,
  Terminal,
  Database,
  Wrench,
  Boxes,
  ShieldCheck,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  MessageSquare,
  ArrowUp,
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
  ShieldCheck,
  GraduationCap,
}

/**
 * Profile Page Component
 * Master page component matching the reference architecture:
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
  const [showTop, setShowTop] = useState(false)

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Scroll listener for showTop and activeNav scroll spy
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true)
      } else {
        setShowTop(false)
      }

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
    },
    {
      icon: GraduationCap,
      label: 'Qualification',
      value: personalInfo.qualification,
    },
    {
      icon: BriefcaseBusiness,
      label: 'Primary Role',
      value: personalInfo.headline,
    },
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5f8ff] text-slate-800 antialiased selection:bg-blue-200 selection:text-blue-950">
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      {/* ================= HEADER / NAVBAR ================= */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-blue-100/80 bg-white/95 backdrop-blur-xl transition-all">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Hamburger Toggle & Brand Logo (25px non-clickable) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 active:scale-95 cursor-pointer"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex items-center select-none cursor-default">
              <span className="navbar-brand-name font-extrabold text-slate-900">
                {personalInfo.name}
              </span>
            </div>
          </div>

          {/* Right: Hire Me CTA */}
          <div className="flex items-center gap-2">
            <a className="btn-primary !px-4 !py-2 text-xs" href="#contact">
              Hire Me <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </header>

      {/* ================= MOBILE NAVIGATION DRAWER ================= */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 h-screen h-[100dvh]">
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
            <div className="flex items-center justify-between border-b border-slate-100 p-4 shrink-0">
              <div className="min-w-0">
                <span className="block text-sm font-extrabold text-slate-900 truncate">
                  {personalInfo.name}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close navigation drawer"
                onClick={() => setMobileNavOpen(false)}
                className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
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

      {/* ================= MAIN CONTENT ================= */}
      <main id="main-content" className="pt-[65px]">
        {/* ================= HERO ================= */}
        <section id="home" className="hero-bg scroll-mt-24 overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:pt-14 lg:pb-24">
            {/* Left Column: Introduction & Primary CTAs */}
            <div className="relative z-10">
              {/* Availability Status Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-brand shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {personalInfo.status}
              </div>

              <p className="mb-3 text-xs font-extrabold uppercase tracking-[.28em] text-brand">
                Hello, I'm
              </p>

              <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl">
                Praneet <span className="text-brand">R</span>
              </h1>

              <h2 className="hero-subtitle mt-4 text-xl font-bold sm:text-2xl">
                Full Stack Developer
              </h2>

              <p className="hero-bio mt-5 max-w-xl text-sm leading-7 sm:text-base">
                {personalInfo.bio}
              </p>

              {/* Action CTAs */}
              <div className="mt-8 flex items-center gap-2 sm:gap-3 w-full">
                <a
                  href="#projects"
                  className="btn-primary flex-1 !px-2.5 !py-2.5 sm:!px-5 sm:!py-3 !text-xs sm:!text-[13px] flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span className="hidden sm:inline">View </span>Projects <ArrowRight size={14} className="shrink-0" />
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Praneet_Resume.pdf"
                  className="btn-secondary flex-1 !px-2.5 !py-2.5 sm:!px-5 sm:!py-3 !text-xs sm:!text-[13px] flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <ArrowDownToLine size={14} className="shrink-0" /> <span className="hidden sm:inline">Download </span>Resume
                </a>
                <a
                  href="#contact"
                  className="btn-secondary flex-1 !px-2.5 !py-2.5 sm:!px-5 sm:!py-3 !text-xs sm:!text-[13px] flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  Contact<span className="hidden sm:inline"> Me</span> <Mail size={14} className="shrink-0" />
                </a>
              </div>

              {/* Social Profiles */}
              <div className="mt-8 flex items-center gap-3">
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
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-3xl border-2 border-blue-200/80 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-3xl bg-blue-100/70 pointer-events-none" />

              <div className="hero-portrait-card">
                <div className="hero-portrait-inner">
                  {/* Profile Avatar Image */}
                  <div className="relative mb-4 h-28 w-28 rounded-full border-4 border-white shadow-xl shadow-blue-600/25 bg-slate-100">
                    <img
                      src={personalInfo.avatarUrl || '/praneet.jpg'}
                      alt={personalInfo.name}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                    <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-emerald-500 border-2 border-white text-white shadow-sm">
                      <Sparkles size={14} />
                    </span>
                  </div>

                  <p className="text-xl font-extrabold text-navy">
                    {personalInfo.name}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    React · Node.js · Databases
                  </p>

                  {/* Roles Badges */}
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-brand shadow-sm border border-blue-100">
                      Full Stack Intern
                    </span>
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-700 shadow-sm border border-slate-200">
                      B.E. CSE
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl bg-white/80 border border-blue-100/60 px-4 py-2 text-center">
                    <p className="text-xs font-semibold text-slate-600">
                      Emergere Computing Solutions Pvt Ltd
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Technology Badge - Centered on bottom border in mobile view */}
              <div className="hero-floating-badge">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-brand">
                  <Code2 size={20} />
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-slate-900">
                    Full Stack
                  </span>
                  <span className="block text-xs font-semibold text-slate-500">
                    Web Development
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ME ================= */}
        <section id="about" className="section-wrap scroll-mt-24">
          <SectionHeading
            icon={User}
            eyebrow="A little about me"
            title="About Me"
            description="Curious by nature. Focused on building practical, user-friendly software."
          />

          <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
            {/* Left: Biography Narrative */}
            <div className="panel p-6 sm:p-8 flex flex-col justify-center">
              <div className="space-y-4">
                {personalInfo.about.map((paragraph, index) => (
                  <p key={index} className="about-bio-text text-sm leading-7 sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Right: Key Metric Statistics */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {personalInfo.stats.map((stat, index) => {
                const IconComponent = STAT_ICONS[index] || Code2
                return (
                  <div
                    key={stat.label}
                    className="panel card-hover p-3 sm:p-5 flex items-center gap-2.5 sm:gap-4"
                  >
                    <div className="shrink-0 grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl sm:rounded-2xl bg-blue-50 text-brand shadow-sm">
                      <IconComponent size={18} className="sm:hidden" />
                      <IconComponent size={22} className="hidden sm:block" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xl sm:text-3xl font-black tracking-tight text-brand leading-none">
                        {stat.value}
                      </p>
                      <p className="about-stat-label mt-1 text-[11px] sm:text-xs font-bold leading-tight">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= PERSONAL INFORMATION ================= */}
        <section id="personal-info" className="section-wrap scroll-mt-24 pt-2">
          <SectionHeading
            icon={IdCard}
            eyebrow="Quick details"
            title="Personal Information"
            description="A few professional details to help you get to know me and connect."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {personalInfoCards.map((item) => (
              <div
                key={item.label}
                className="personal-info-card panel card-hover flex items-start gap-3.5 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand">
                  <item.icon size={20} />
                </span>
                <div>
                  <span className="personal-info-label block text-xs font-semibold">
                    {item.label}
                  </span>
                  <span className="personal-info-value mt-1 block text-sm font-extrabold">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="section-wrap scroll-mt-24">
          <SectionHeading
            icon={GraduationCap}
            eyebrow="Academic background"
            title="Education"
            description="Formal computer science engineering foundations and final year engineering milestone."
          />

          <div className="panel overflow-hidden">
            <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-start">
              {/* Degree Icon */}
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand shadow-sm">
                <GraduationCap size={32} />
              </div>

              <div className="min-w-0 flex-1">
                {/* Degree Title & Institution */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="education-degree-title text-xl font-black">
                      {education.degree}
                    </h3>
                    <p className="education-institution mt-1 text-sm font-semibold">
                      {education.institution}
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-brand border border-blue-100">
                    {education.period}
                  </span>
                </div>

                {/* Academic Metadata Grid */}
                <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-brand" />
                    <div>
                      <span className="block text-xs font-semibold text-slate-400">Location</span>
                      <span className="education-meta-value mt-0.5 block font-bold">{education.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CalendarDays size={17} className="mt-0.5 shrink-0 text-brand" />
                    <div>
                      <span className="block text-xs font-semibold text-slate-400">Duration</span>
                      <span className="education-meta-value mt-0.5 block font-bold">{education.period}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award size={17} className="mt-0.5 shrink-0 text-brand" />
                    <div>
                      <span className="block text-xs font-semibold text-slate-400">Degree Status</span>
                      <span className="education-meta-value mt-0.5 block font-bold">Course Completed</span>
                    </div>
                  </div>
                </div>

                {/* Final Year Project Highlight */}
                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Final Year Project
                  </div>
                  <p className="education-project-title mt-1.5 text-base font-extrabold">
                    {education.finalYearProject}
                  </p>
                  <p className="education-project-desc mt-1 text-xs leading-5">
                    An intelligent system leveraging modern frontend frameworks and backend NLP APIs to generate contextually relevant, professional email responses.
                  </p>
                </div>

                {/* Action Button */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCert(courseCompletionCert)}
                    className="btn-primary !py-2.5 !px-5 text-xs inline-flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
                  >
                    <Award size={16} className="shrink-0" />
                    <span>Course Completion Certificate</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TECHNICAL SKILLS ================= */}
        <section id="skills" className="section-wrap scroll-mt-24">
          <SectionHeading
            icon={Code2}
            eyebrow="What I work with"
            title="My Skills"
            description="Core competencies and specialized areas I use to build complete end-to-end applications."
          />

          <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-4">
            {skills.map((skillGroup) => {
              const IconComponent = SKILL_ICON_MAP[skillGroup.iconName] || Terminal
              return (
                <div
                  key={skillGroup.title}
                  className="panel card-hover flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand">
                        <IconComponent size={22} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-extrabold text-[#080808] leading-tight">
                          {skillGroup.title}
                        </h3>
                        <p className="mt-1 text-xs leading-4 font-medium text-slate-500 min-h-[32px]">
                          {skillGroup.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                    {skillGroup.tags.map((tag) => (
                      <span key={tag} className="tag tag-blue !text-[10.5px] !py-1 !px-2 font-bold">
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
        <section id="tech-stack" className="section-wrap scroll-mt-24 pt-2">
          <SectionHeading
            icon={Boxes}
            title="My Tech Stack"
            description="Core programming languages, frameworks, libraries, and tools I use daily."
          />

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {stack.map((item) => (
              <div
                key={item.name}
                className="panel card-hover group flex flex-col items-center justify-center gap-2 sm:gap-3 p-3 sm:p-5 text-center transition-all"
              >
                <span
                  className={`grid h-11 w-11 sm:h-14 sm:w-14 place-items-center rounded-xl sm:rounded-2xl border shadow-sm transition-transform duration-200 group-hover:scale-110 ${item.color}`}
                >
                  <TechIcon name={item.name} className="h-5 w-5 sm:h-7 sm:w-7 transition-transform" />
                </span>
                <span className="tech-item-name text-[11px] sm:text-xs font-bold group-hover:text-brand transition-colors truncate w-full">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <FeaturedProjects />

        {/* ================= EXPERIENCE ================= */}
        <section id="experience" className="section-wrap scroll-mt-24">
          <SectionHeading
            icon={BriefcaseBusiness}
            eyebrow="Professional journey"
            title="Experience"
            description="Internship experience and hands-on contributions that continue to shape my software development skills."
          />

          {/* Internship Cards */}
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.role} className="panel p-6 sm:p-8">
                <div className="grid gap-6 md:grid-cols-[.85fr_1.15fr]">
                  {/* Role, Company & Status */}
                  <div className="border-b border-slate-100 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-brand">
                      <BriefcaseBusiness size={22} />
                    </div>
                    <h3 className="experience-role-title text-lg font-black">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-brand">
                      {exp.company}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                        {exp.date}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                        {exp.status}
                      </span>
                    </div>
                  </div>

                  {/* Description & Applied Technologies */}
                  <div>
                    <p className="text-sm leading-7 text-[#080808]">
                      {exp.description}
                    </p>
                    <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[.2em] text-brand">
                      Applied Technologies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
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
          <div className="mt-10">
            <h3
              style={{ color: '#000000' }}
              className="mb-5 flex items-center gap-2.5 text-xl font-black text-[#000000]"
            >
              <Award className="text-brand" size={22} /> Achievements & Milestones
            </h3>

            <div className="relative space-y-4 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-blue-200">
              {achievements.map((item) => {
                const IconComp = ACHIEVEMENT_ICONS[item.iconName] || Award
                return (
                  <div key={item.title} className="relative flex gap-4">
                    <div className="z-10 mt-3.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-blue-100 bg-white text-brand shadow-sm">
                      <IconComp size={18} />
                    </div>
                    <div className="panel card-hover flex-1 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-extrabold text-[#080808]">
                          {item.title}
                        </h4>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-brand border border-blue-100">
                          {item.year}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-6 text-[#080808]">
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
        <section id="certifications" className="section-wrap scroll-mt-24">
          <SectionHeading
            icon={Award}
            eyebrow="Learning & growth"
            title="Certifications"
            description="Courses and verified credentials that support my continuous learning and technical mastery."
          />

          <div className="grid gap-3.5 md:grid-cols-2">
            {certificates.map((cert) => (
              <button
                key={cert.title}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="panel card-hover flex w-full items-center gap-4 p-5 text-left transition-all cursor-pointer"
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 ${cert.color} shadow-sm`}
                >
                  <Award size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="cert-card-title block text-sm font-extrabold">
                    {cert.title}
                  </span>
                  <span className="cert-card-issuer mt-1 block text-xs font-semibold text-slate-500">
                    {cert.issuer}
                  </span>
                </span>
                <ExternalLink size={16} className="shrink-0 text-slate-400 group-hover:text-brand" />
              </button>
            ))}
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="section-wrap scroll-mt-24 pb-6">
          <div className="w-full rounded-3xl bg-navy p-6 text-white shadow-2xl shadow-blue-950/25 sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10 items-center">
              {/* Left Side: Direct Contact Details & Social Channels */}
              <div className="py-1">
                <div className="mb-2 text-[11px] font-black uppercase tracking-[.22em] text-sky-300">
                  Get in touch
                </div>

                <h2 className="flex items-center gap-2.5 text-2xl font-black tracking-tight sm:text-3xl lg:text-[35px] leading-tight">
                  <Mail className="text-sky-300 shrink-0" size={28} />
                  <span>Let's build something <span className="text-sky-300">great.</span></span>
                </h2>

                <p className="mt-3.5 max-w-md text-xs leading-6 text-blue-100/80 sm:text-sm">
                  Have a full-time role, internship, or collaborative software project in mind? Reach out and I'll get back to you promptly.
                </p>

                <div className="mt-6 space-y-3">
                  {/* Email Link */}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group flex items-center gap-3 text-xs sm:text-sm font-semibold text-blue-50 transition hover:text-sky-300"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition group-hover:bg-sky-400 group-hover:text-navy">
                      <Mail size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] text-blue-200/70">Email directly</span>
                      <span className="truncate block">{personalInfo.email}</span>
                    </span>
                  </a>

                  {/* LinkedIn Link */}
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 text-xs sm:text-sm font-semibold text-blue-50 transition hover:text-sky-300"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition group-hover:bg-sky-400 group-hover:text-navy">
                      <Linkedin size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] text-blue-200/70">LinkedIn Network</span>
                      <span>Connect on LinkedIn</span>
                    </span>
                  </a>

                  {/* GitHub Link */}
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 text-xs sm:text-sm font-semibold text-blue-50 transition hover:text-sky-300"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition group-hover:bg-sky-400 group-hover:text-navy">
                      <Github size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] text-blue-200/70">GitHub Repositories</span>
                      <span>Explore my GitHub</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Side: Message Form */}
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-white/10 bg-white p-5 sm:p-6 text-slate-800 shadow-xl"
              >
                <h3 className="contact-form-title flex items-center gap-2 text-lg font-black">
                  <MessageSquare className="text-brand shrink-0" size={20} />
                  <span>Drop me a message</span>
                </h3>
                <p className="contact-form-subheading mt-0.5 text-xs font-medium">
                  Feel free to say hi or discuss engineering opportunities.
                </p>

                <div className="mt-4 grid gap-3">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-bold text-slate-700">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleContactChange}
                      className="form-input mt-1"
                      placeholder="e.g. Alex Smith"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-bold text-slate-700">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleContactChange}
                      className="form-input mt-1"
                      placeholder="alex@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-bold text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleContactChange}
                      className="form-input contact-textarea mt-1"
                      placeholder="Tell me about your team or project idea..."
                    />
                  </div>

                  <button
                    disabled={isSubmitting}
                    className="btn-primary w-full py-2.5 text-xs font-bold disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer"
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
                      className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-900 animate-in fade-in duration-300"
                    >
                      <p className="flex items-center gap-1.5 font-bold text-red-950">
                        <AlertCircle size={15} className="text-red-600 shrink-0" />
                        {errorMessage}
                      </p>
                    </div>
                  )}

                  {/* Submission Confirmation Banner */}
                  {isSubmitted && (
                    <div
                      role="status"
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-5 text-emerald-950 animate-in fade-in duration-300"
                    >
                      <p className="flex items-center gap-1.5 font-bold text-emerald-950">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                        Thank you! Your message has been sent successfully.
                      </p>
                      <p className="mt-0.5 text-slate-600 text-[11px]">
                        I have received your message and will get back to you promptly.
                      </p>
                      <button
                        type="button"
                        onClick={handleContactReset}
                        className="mt-1 text-xs font-bold text-emerald-800 underline cursor-pointer hover:text-emerald-950"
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
      <footer className="border-t border-blue-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-slate-500 font-medium">
            Designed & built with React and CSS · © 2026 Praneet R
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollTop()
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-blue-800 transition-colors"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>

      {/* ================= SCROLL TO TOP FLOATING BUTTON ================= */}
      {showTop && (
        <button
          className="scroll-top"
          onClick={scrollTop}
          aria-label="Scroll to top of page"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}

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
