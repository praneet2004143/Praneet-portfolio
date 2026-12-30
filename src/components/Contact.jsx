import React, { useState } from 'react'
import {
  Mail,
  Linkedin,
  Github,
  MessageSquare,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { submitContactMessage } from '../services/contactService'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
}

function validateContactForm(form) {
  if (!form.name.trim() || form.name.trim().length < 2) {
    return 'Please enter your name (at least 2 characters).'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email.trim())) {
    return 'Please enter a valid email address.'
  }
  if (!form.subject.trim() || form.subject.trim().length < 2) {
    return 'Please enter a subject (at least 2 characters).'
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    return 'Please enter a message (at least 10 characters).'
  }
  return ''
}

/**
 * Contact Component
 * Renders direct contact channels and the validated Web3Forms contact form
 * with honeypot spam protection, loading states, and status alerts.
 */
export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 'bot' : '') : value,
    }))
    if (errorMessage) setErrorMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setIsSubmitted(false)

    const validationError = validateContactForm(formData)
    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    setIsSubmitting(true)
    try {
      const data = await submitContactMessage(formData)
      if (data.success) {
        setIsSubmitted(true)
        setFormData(INITIAL_FORM)
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setErrorMessage('Network error. Please check your connection or email directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setErrorMessage('')
  }

  return (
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
              <span>Let&apos;s build something <span className="contact-highlight-text">great.</span></span>
            </h2>
            <div
              className="section-heading-line"
              aria-hidden="true"
              style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #60a5fa 65%, transparent 100%)' }}
            />

            <p className="contact-description">
              Have a full-time role, internship, or collaborative software project in mind? Reach out and I&apos;ll get back to you promptly.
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
            onSubmit={handleSubmit}
            noValidate
            className="contact-form-panel"
          >
            <h3 className="contact-form-title">
              <MessageSquare className="contact-form-icon" size={20} />
              <span>Drop me a message</span>
            </h3>
            <p className="contact-form-subheading">
              Feel free to say hi or discuss engineering opportunities.
            </p>

            {/* Honeypot spam protection field */}
            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(formData.botcheck)}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
            />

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
                  onChange={handleChange}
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
                  onChange={handleChange}
                  className="form-input"
                  placeholder="alex@company.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. Full Stack Developer Role"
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
                  onChange={handleChange}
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
                <div role="alert" className="contact-alert-error">
                  <p className="alert-content">
                    <AlertCircle size={15} className="alert-icon-error" />
                    {errorMessage}
                  </p>
                </div>
              )}

              {/* Submission Confirmation Banner */}
              {isSubmitted && (
                <div role="status" className="contact-alert-success">
                  <p className="alert-content">
                    <CheckCircle2 size={15} className="alert-icon-success" />
                    Thank you! Your message has been sent successfully.
                  </p>
                  <p className="alert-subtext">
                    I have received your message and will get back to you promptly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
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
  )
}
