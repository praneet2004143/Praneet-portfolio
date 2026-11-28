import React from 'react'
import { Code2, MonitorSmartphone, Terminal, Database, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skills } from '../data/portfolioData'
import '../styles/Skills.css'

const ICON_MAP = {
  MonitorSmartphone,
  Terminal,
  Database,
  Wrench,
}

/**
 * Skills Section Component
 * Displays technical skill categories (Frontend, Database, Backend, Tools & DevOps)
 * with descriptive badges for each skill.
 */
export default function Skills() {
  return (
    <section id="skills" className="section-wrap scroll-mt-24">
      <SectionHeading
        icon={Code2}
        eyebrow="What I work with"
        title="My Skills"
        description="Core competencies and specialized areas I use to build complete end-to-end applications."
      />

      <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-4">
        {skills.map((skillGroup) => {
          const IconComponent = ICON_MAP[skillGroup.iconName] || Terminal
          return (
            <div
              key={skillGroup.title}
              className="panel card-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand">
                    <IconComponent size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-extrabold text-[#080808] leading-tight">
                      {skillGroup.title}
                    </h3>
                    <p className="mt-1 text-xs leading-4 font-medium text-slate-500 min-h-[32px]">
                      {skillGroup.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                {skillGroup.tags.map((tag) => (
                  <span key={tag} className="tag tag-blue !text-[10.5px] !py-1 !px-2 font-bold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
