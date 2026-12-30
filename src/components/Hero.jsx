import React, { useState, useEffect } from 'react'
import { ArrowRight, ArrowDownToLine, Mail, Github, Linkedin, Code2 } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

/**
 * Hero Component
 * Displays the professional introduction, animated role subtitle,
 * primary action CTAs (Projects, Resume, Contact), social links,
 * and the portrait visual card.
 */
export default function Hero({ introReady = true }) {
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

  return (
    <section id="home" className={`hero-section hero-bg ${introReady ? 'hero-revealed' : 'hero-waiting'}`}>
      <div className="hero-container">
        {/* Left Column: Introduction & Primary CTAs */}
        <div className="hero-content">
          <p className="hero-eyebrow">
            Hello, I&apos;m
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
              target="_blank"
              rel="noopener noreferrer"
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
                  decoding="async"
                />
              </div>

              <p className="hero-card-name">
                {personalInfo.name}
              </p>
              <p className="hero-card-tagline">
                B.E. CSE · 2026 Graduate
              </p>
            </div>
          </div>

          {/* Floating Technology Badge - Centered on bottom border in mobile view */}
          <div className="hero-floating-badge">
            <span className="floating-badge-icon">
              <Code2 size={20} />
            </span>
            <span className="floating-badge-text">
              <span className="badge-title">
                Open to Work
              </span>
              <span className="badge-subtitle">
                Software &amp; Web Roles
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
