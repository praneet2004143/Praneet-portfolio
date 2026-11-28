import React, { useState } from 'react'
import { Mail, Linkedin, Github, Send, CheckCircle2, Loader2, AlertCircle, MessageSquare } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import '../styles/Contact.css'

/**
 * Contact Section Component
 * Provides direct contact links (Email, LinkedIn, GitHub)
 * alongside an interactive message form connected to Web3Forms.
 */
export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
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
    } catch (err) {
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
            onSubmit={handleSubmit}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
                  className="form-input contact-textarea mt-1"
                  placeholder="Tell me about your team or project idea..."
                />
              </div>

              <button
                disabled={isSubmitting}
                className="btn-primary w-full py-2.5 text-xs font-bold disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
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
                    onClick={handleReset}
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
  )
}
