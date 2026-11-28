import React, { useState } from 'react'
import { Github, ArrowUpRight, ShieldCheck, Zap, Sparkles } from 'lucide-react'
import '../styles/ProjectCard.css'

// Map of category/tag icons
const iconMap = {
  ShieldCheck,
  Zap,
  Sparkles,
}

/**
 * ProjectVisual
 * Renders the project thumbnail image,
 * or a graceful fallback if the image fails to load.
 */
function ProjectVisual({ project }) {
  const [hasError, setHasError] = useState(false)

  if (!project.image || hasError) {
    return (
      <div className="p-3 sm:p-3.5 pb-0">
        <div className="w-full aspect-[16/10] sm:aspect-[1.51] overflow-hidden rounded-xl bg-gradient-to-br from-blue-900 to-navy p-4 flex flex-col justify-between">
          <div className="flex gap-1.5">
            <span className="block h-2 w-2 rounded-full bg-red-400" />
            <span className="block h-2 w-2 rounded-full bg-amber-400" />
            <span className="block h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">{project.title}</h4>
            <p className="text-xs text-blue-200/80 line-clamp-1">{project.description}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-3.5 pb-0">
      <div className="relative w-full aspect-[16/10] sm:aspect-[1.51] overflow-hidden rounded-xl border border-slate-200/80 bg-slate-900/5 shadow-sm">
        <img
          src={project.image}
          alt={`${project.title} UI Preview`}
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
      </div>
    </div>
  )
}

/**
 * ProjectCard
 * Renders an individual project showcase card with its visual,
 * details, highlights, and source code link.
 *
 * @param {{ project: Object, index: number }} props
 */
export default function ProjectCard({ project, index }) {
  const IconComponent = iconMap[project.iconName] || ShieldCheck

  return (
    <article className="panel card-hover group flex flex-col justify-between overflow-hidden shrink-0 w-[290px] sm:w-[330px] md:w-[350px] snap-start">
      <div>
        <ProjectVisual project={project} />

        <div className="p-4 sm:p-5 pt-3 sm:pt-3.5">
          {/* Category & Icon */}
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="tag tag-blue font-bold text-[11px] py-0.5 px-2">
              {project.category}
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-blue-50 text-brand">
              <IconComponent size={16} />
            </span>
          </div>

          {/* Title */}
          <h3 className="project-card-title text-sm sm:text-base font-extrabold group-hover:text-brand transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="project-card-desc mt-1.5 text-xs leading-5 min-h-[38px] line-clamp-2">
            {project.description}
          </p>

          {/* Feature Highlights */}
          {project.highlights && (
            <div className="mt-3 flex flex-wrap gap-1">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="project-highlight-badge rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: GitHub Link & Index */}
      <div className="flex items-center justify-between border-t border-slate-100 px-4 sm:px-5 py-3 bg-slate-50/50">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-blue-800 transition-colors"
        >
          <Github size={14} /> Source Code <ArrowUpRight size={12} />
        </a>
        <span className="text-[10px] font-bold text-slate-400">
          Project {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </article>
  )
}
