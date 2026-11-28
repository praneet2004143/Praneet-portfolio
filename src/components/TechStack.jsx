import React from 'react'
import { Boxes } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { stack } from '../data/portfolioData'
import { TechIcon } from './TechIcons'
import '../styles/TechStack.css'

/**
 * TechStack Component
 * Displays grid cards of primary tools, frameworks, and technologies.
 */
export default function TechStack() {
  return (
    <section id="tech-stack" className="section-wrap scroll-mt-24 pt-2">
      <SectionHeading
        icon={Boxes}
        title="My Tech Stack"
        description="Core programming languages, frameworks, libraries, and tools I use daily."
      />

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {stack.map((item) => (
          <div
            key={item.name}
            className="panel card-hover group flex flex-col items-center justify-center gap-2 sm:gap-3 p-3 sm:p-5 text-center transition-all"
          >
            <span
              className={`grid h-11 w-11 sm:h-14 sm:w-14 place-items-center rounded-xl sm:rounded-2xl border shadow-sm transition-transform duration-200 group-hover:scale-110 ${item.color}`}
            >
              <TechIcon name={item.name} className="h-5 w-5 sm:h-7 sm:w-7 transition-transform" />
            </span>
            <span className="tech-item-name text-[11px] sm:text-xs font-bold group-hover:text-brand transition-colors truncate w-full">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
