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
  Award,
  GraduationCap,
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
    <div className="portfolio-page">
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

          {/* Right: Hire Me CTA */}
          <div className="navbar-right">
            <a className="btn-primary navbar-hire-btn" href="#contact">
              Hire Me <ArrowUpRight size={14} />
            </a>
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
                  className={`drawer-nav-item ${
                    activeNav === id ? 'drawer-nav-item-active' : ''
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
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('contact')
                }}
                className="btn-primary drawer-action-btn"
              >
                Hire Me <ArrowUpRight size={14} />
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
              {/* Availability Status Badge */}
              <div className="hero-status-badge">
                <span className="status-ping-wrap">
                  <span className="status-ping-wave" />
                  <span className="status-ping-dot" />
                </span>
                {personalInfo.status}
              </div>

              <p className="hero-eyebrow">
                Hello, I'm
              </p>

              <h1 className="hero-title">
                Praneet <span className="hero-highlight">R</span>
              </h1>

              <h2 className="hero-subtitle">
                Full Stack Developer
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
            eyebrow="A little about me"
            title="About Me"
            description="Curious by nature. Focused on building practical, user-friendly software."
          />

          <div className="about-grid">
            {/* Left: Biography Narrative */}
            <div className="about-narrative-panel panel">
              <div className="about-paragraphs">
                {personalInfo.about.map((paragraph, index) => (
                  <p key={index} className="about-bio-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Right: Key Metric Statistics */}
            <div className="about-stats-grid">
              {personalInfo.stats.map((stat, index) => {
                const IconComponent = STAT_ICONS[index] || Code2
                return (
                  <div
                    key={stat.label}
                    className="about-stat-card panel card-hover"
                  >
                    <div className="stat-card-icon-box">
                      <IconComponent size={20} />
                    </div>
                    <div className="stat-card-info">
                      <p className="about-stat-value">
                        {stat.value}
                      </p>
                      <p className="about-stat-label">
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
        <section id="personal-info" className="personal-info-section section-wrap">
          <SectionHeading
            icon={IdCard}
            eyebrow="Quick details"
            title="Personal Information"
            description="A few professional details to help you get to know me and connect."
          />

          <div className="personal-info-grid">
            {personalInfoCards.map((item) => (
              <div
                key={item.label}
                className="personal-info-card panel card-hover"
              >
                <span className="personal-info-icon-box">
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
            eyebrow="Academic background"
            title="Education"
            description="Formal computer science engineering foundations and final year engineering milestone."
          />

          <div className="education-panel panel">
            <div className="education-card-body">
              {/* Degree Icon */}
              <div className="education-icon-box">
                <GraduationCap size={32} />
              </div>

              <div className="education-content">
                {/* Degree Title & Institution */}
                <div className="education-role-header">
                  <div>
                    <h3 className="education-degree-title">
                      {education.degree}
                    </h3>
                    <p className="education-institution">
                      {education.institution}
                    </p>
                  </div>
                  <span className="education-period-badge">
                    {education.period}
                  </span>
                </div>

                {/* Academic Metadata Grid with clean semantic edu-label & edu-value */}
                <div className="education-details-grid">
                  <div className="education-detail-item">
                    <MapPin size={17} className="education-detail-icon" />
                    <div className="education-detail-text">
                      <span className="edu-label">Location</span>
                      <span className="edu-value">{education.location}</span>
                    </div>
                  </div>

                  <div className="education-detail-item">
                    <CalendarDays size={17} className="education-detail-icon" />
                    <div className="education-detail-text">
                      <span className="edu-label">Duration</span>
                      <span className="edu-value">{education.period}</span>
                    </div>
                  </div>

                  <div className="education-detail-item">
                    <Award size={17} className="education-detail-icon" />
                    <div className="education-detail-text">
                      <span className="edu-label">Degree Status</span>
                      <span className="edu-value">Course Completed</span>
                    </div>
                  </div>
                </div>

                {/* Final Year Project Highlight */}
                <div className="education-project-box">
                  <div className="education-project-eyebrow">
                    <span className="project-eyebrow-dot" />
                    Final Year Project
                  </div>
                  <p className="education-project-title">
                    {education.finalYearProject}
                  </p>
                  <p className="education-project-desc">
                    An intelligent system leveraging modern frontend frameworks and backend NLP APIs to generate contextually relevant, professional email responses.
                  </p>
                </div>

                {/* Action Button */}
                <div className="education-actions">
                  <button
                    type="button"
                    onClick={() => setActiveCert(courseCompletionCert)}
                    className="btn-primary education-cert-btn"
                  >
                    <Award size={16} className="cert-btn-icon" />
                    <span>Course Completion Certificate</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TECHNICAL SKILLS ================= */}
        <section id="skills" className="skills-section section-wrap">
          <SectionHeading
            icon={Code2}
            eyebrow="What I work with"
            title="My Skills"
            description="Core competencies and specialized areas I use to build complete end-to-end applications."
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
                    <div className="skill-icon-box">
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
            description="Core programming languages, frameworks, libraries, and tools I use daily."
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
            eyebrow="Professional journey"
            title="Experience"
            description="Internship experience and hands-on contributions that continue to shape my software development skills."
          />

          {/* Internship Cards */}
          <div className="experience-cards-list">
            {experience.map((exp) => (
              <div key={exp.role} className="experience-card panel">
                <div className="experience-grid">
                  {/* Role, Company & Status */}
                  <div className="experience-meta-col">
                    <div className="experience-icon-box">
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
              <Award className="section-icon-blue" size={22} /> Achievements & Milestones
            </h3>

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
            eyebrow="Learning & growth"
            title="Certifications"
            description="Courses and verified credentials that support my continuous learning and technical mastery."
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
