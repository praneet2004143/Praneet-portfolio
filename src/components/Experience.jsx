import React from 'react'
import { BriefcaseBusiness, Award, ShieldCheck, GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { experience, achievements } from '../data/portfolioData'
import '../styles/Experience.css'

const ACHIEVEMENT_ICONS = {
  BriefcaseBusiness,
  ShieldCheck,
  GraduationCap,
}

/**
 * Experience Section Component
 * Displays internship positions, technical responsibilities, applied technologies,
 * and a vertical milestone timeline of key achievements.
 */
export default function Experience() {
  return (
    <section id="experience" className="section-wrap scroll-mt-24">
      <SectionHeading
        icon={BriefcaseBusiness}
        eyebrow="Professional journey"
        title="Experience"
        description="Internship experience and hands-on contributions that continue to shape my software development skills."
      />

      {/* Internship Cards */}
      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.role} className="panel p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-[.85fr_1.15fr]">
              {/* Role, Company & Status */}
              <div className="border-b border-slate-100 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-brand">
                  <BriefcaseBusiness size={22} />
                </div>
                <h3 className="experience-role-title text-lg font-black">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm font-bold text-brand">
                  {exp.company}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {exp.date}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                    {exp.status}
                  </span>
                </div>
              </div>

              {/* Description & Applied Technologies */}
              <div>
                <p className="text-sm leading-7 text-[#080808]">
                  {exp.description}
                </p>
                <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[.2em] text-brand">
                  Applied Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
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
      <div className="mt-10">
        <h3
          style={{ color: '#000000' }}
          className="mb-5 flex items-center gap-2.5 text-xl font-black text-[#000000]"
        >
          <Award className="text-brand" size={22} /> Achievements & Milestones
        </h3>

        <div className="relative space-y-4 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-blue-200">
          {achievements.map((item) => {
            const IconComp = ACHIEVEMENT_ICONS[item.iconName] || Award
            return (
              <div key={item.title} className="relative flex gap-4">
                <div className="z-10 mt-3.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-blue-100 bg-white text-brand shadow-sm">
                  <IconComp size={18} />
                </div>
                <div className="panel card-hover flex-1 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-[#080808]">
                      {item.title}
                    </h4>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-brand border border-blue-100">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#080808]">
                    {item.description}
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
