import React from 'react'
import { GraduationCap, MapPin, CalendarDays, Award } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { education, certificates } from '../data/portfolioData'
import '../styles/Education.css'

/**
 * Education Section Component
 * Displays university degree, institution details, final year engineering project,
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
                onClick={() => onOpenCert(courseCompletionCert)}
                className="btn-primary !py-2.5 !px-5 text-xs inline-flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Award size={16} className="shrink-0" />
                <span>Course Completion Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
