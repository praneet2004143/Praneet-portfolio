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
        title="About Me"
      />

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
  )
}
