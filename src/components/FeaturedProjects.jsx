import React, { useState, useEffect, useRef } from 'react'
import { FolderGit2, ChevronLeft, ChevronRight, Github, ArrowUpRight, ShieldCheck, Zap, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'
import '../css/FeaturedProjects.css'

// Map of category/tag icons
const iconMap = {
  ShieldCheck,
  Zap,
  Sparkles,
}

/**
 * ProjectVisual Component
 * Renders the project thumbnail preview image,
 * or a graceful fallback if the image is unavailable.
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
 * FeaturedProjects Component
 * Horizontally scrollable carousel matching the exact layout:
 * - Single card centered on mobile screens (100% width)
 * - 350px card width on desktop
 * - Full sentence descriptions without truncation
 * - Prev/Next navigation controls with bound checking
 */
export default function FeaturedProjects() {
  const sliderRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Calculate card width dynamically for smooth scrolling
  const getCardStep = () => {
    if (!sliderRef.current) return 350
    const firstCard = sliderRef.current.firstElementChild
    return firstCard ? firstCard.getBoundingClientRect().width + 20 : 350
  }

  // Update navigation button active/disabled states
  const checkScrollBounds = () => {
    if (!sliderRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
  }

  // Listen to scroll events on slider container
  useEffect(() => {
    checkScrollBounds()
    const slider = sliderRef.current
    if (slider) {
      slider.addEventListener('scroll', checkScrollBounds, { passive: true })
      window.addEventListener('resize', checkScrollBounds)
    }
    return () => {
      if (slider) slider.removeEventListener('scroll', checkScrollBounds)
      window.removeEventListener('resize', checkScrollBounds)
    }
  }, [])

  // Scroll left or right by one card step
  const handleScroll = (direction) => {
    if (!sliderRef.current) return
    const step = getCardStep()
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    })
  }

  return (
    <section id="projects" className="section-wrap scroll-mt-24">
      {/* Section Header */}
      <SectionHeading
        icon={FolderGit2}
        eyebrow="Selected work"
        title="Featured Projects"
        description="A selection of software projects that demonstrate my interest in full-stack engineering, databases, and secure architecture."
      />

      {/* Horizontal Carousel */}
      <div
        ref={sliderRef}
        className="mt-4 flex gap-5 overflow-x-auto scroll-smooth pb-4 pt-2 snap-x snap-mandatory projects-slider no-scrollbar"
      >
        {projects.map((project, index) => {
          const IconComponent = iconMap[project.iconName] || ShieldCheck

          return (
            <article
              key={project.title}
              className="panel card-hover group flex flex-col justify-between overflow-hidden shrink-0 project-card-panel"
            >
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

                  {/* Description - Full Sentence Display */}
                  <p className="project-card-desc mt-1.5 text-xs leading-5">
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
        })}
      </div>

      {/* Centered Controls for Mobile and Touch Devices */}
      <div className="mt-5 flex items-center justify-center">
        <div className="flex items-center gap-1.5 rounded-full bg-white border border-blue-200 p-1 shadow-sm">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            className={`grid h-8 w-8 place-items-center rounded-full transition-all ${
              canScrollLeft
                ? 'text-slate-700 hover:bg-blue-50 hover:text-brand cursor-pointer'
                : 'text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="h-4 w-px bg-slate-200" />
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            className={`grid h-8 w-8 place-items-center rounded-full transition-all ${
              canScrollRight
                ? 'text-slate-700 hover:bg-blue-50 hover:text-brand cursor-pointer'
                : 'text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
