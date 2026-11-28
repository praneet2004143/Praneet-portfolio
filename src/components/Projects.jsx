import React, { useState, useEffect, useRef } from 'react'
import { FolderGit2, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolioData'
import '../styles/Projects.css'

/**
 * Projects Section Component
 * Displays a horizontally scrollable carousel of portfolio projects.
 */
export default function Projects() {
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
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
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
                ? 'text-slate-700 hover:bg-blue-50 hover:text-brand'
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
                ? 'text-slate-700 hover:bg-blue-50 hover:text-brand'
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
