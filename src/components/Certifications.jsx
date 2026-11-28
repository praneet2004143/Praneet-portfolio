import React from 'react'
import { Award, ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/portfolioData'
import '../styles/Certifications.css'

/**
 * Certifications Section Component
 * Displays grid cards of verified professional credentials and certificates.
 * Clicking any card triggers the full-detail modal view.
 *
 * @param {{ onOpenCert: (certificate: Object) => void }} props
 */
export default function Certifications({ onOpenCert }) {
  return (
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
            onClick={() => onOpenCert(cert)}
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
  )
}
