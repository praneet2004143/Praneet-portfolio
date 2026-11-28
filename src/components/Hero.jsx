import React from 'react'
import { ArrowRight, ArrowDownToLine, Mail, Github, Linkedin, Code2, Sparkles } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import '../styles/Hero.css'

/**
 * Hero Section Component
 * Welcomes visitors with introduction headlines, availability status,
 * call-to-action buttons, social links, and an illustrated portrait card.
 */
export default function Hero() {
  return (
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

          <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white/70 p-4 shadow-2xl shadow-blue-900/10 backdrop-blur-md">
            <div className="portrait-placeholder flex min-h-[340px] flex-col items-center justify-center rounded-[24px] border border-blue-100/80 px-6 text-center sm:min-h-[400px]">

              {/* Profile Avatar Image */}
              <div className="relative mb-5 h-28 w-28 rounded-full border-4 border-white shadow-xl shadow-blue-600/25 bg-slate-100">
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
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-brand shadow-sm border border-blue-100">
                  Full Stack Intern
                </span>
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-700 shadow-sm border border-slate-200">
                  B.E. CSE
                </span>
              </div>

              <div className="mt-6 rounded-xl bg-white/80 border border-blue-100/60 p-3 text-center">
                <p className="text-xs font-semibold text-slate-600">
                  Emergere Computing Solutions Pvt Ltd
                </p>
              </div>
            </div>
          </div>

          {/* Floating Technology Badge */}
          <div className="absolute -bottom-6 right-3 flex items-center gap-3 rounded-2xl border border-blue-100 bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:right-0">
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
  )
}
