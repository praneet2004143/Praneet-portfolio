import React from 'react'
import { User, BriefcaseBusiness, Code2, GraduationCap, Zap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { personalInfo } from '../data/portfolioData'
import '../styles/About.css'

const STAT_ICONS = [BriefcaseBusiness, Code2, GraduationCap, Zap]

/**
 * About Section Component
 * Displays biographical narrative and key metric statistics cards.
 */
export default function About() {
  return (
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
  )
}
