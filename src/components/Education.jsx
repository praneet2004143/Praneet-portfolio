import React from 'react'
import { GraduationCap, BookOpen, School, Award } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { educationList, certificates } from '../data/portfolioData'
import '../styles/Education.css'

const EDU_ICON_MAP = {
  GraduationCap,
  BookOpen,
  School,
}

/**
 * Education Section Component
 * Displays university degree, school certifications, scores,
 * and quick link to view the official course completion certificate.
 *
 * @param {{ onOpenCert: (certificate: Object) => void }} props
 */
export default function Education({ onOpenCert }) {
  // Retrieve the course completion certificate from portfolioData
  const courseCompletionCert =
    certificates.find((c) => c.id.includes('CC')) || certificates[0]

  return (
    <section id="education" className="section-wrap scroll-mt-24">
      <SectionHeading
        icon={GraduationCap}
        title="Education"
        description="Formal computer science engineering foundations and academic milestones."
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
                        onClick={() => onOpenCert(courseCompletionCert)}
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
  )
}
