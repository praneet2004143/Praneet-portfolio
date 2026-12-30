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
      <div className="project-visual-wrapper">
        <div className="project-fallback-box">
          <div className="project-fallback-dots">
            <span className="dot-red" />
            <span className="dot-amber" />
            <span className="dot-green" />
          </div>
          <div>
            <h4 className="project-fallback-title">{project.title}</h4>
            <p className="project-fallback-desc">{project.description}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual-wrapper">
      <div className="project-img-container">
        <img
          src={project.image}
          alt={`${project.title} UI Preview`}
          className="project-card-img"
          loading="lazy"
          decoding="async"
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
 * - 100% pure semantic classes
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
    <section id="projects" className="featured-projects-section section-wrap">
      {/* Section Header */}
      <SectionHeading
        icon={FolderGit2}
        title="Featured Projects"
      />

      {/* Horizontal Carousel Track */}
      <div
        ref={sliderRef}
        className="projects-slider-track no-scrollbar"
      >
        {projects.map((project, index) => {
          const IconComponent = iconMap[project.iconName] || ShieldCheck

          return (
            <article
              key={project.title}
              className="project-card-panel panel card-hover"
            >
              <div className="project-card-top-wrapper">
                <ProjectVisual project={project} />

                <div className="project-card-body">
                  {/* Category & Icon */}
                  <div className="project-category-row">
                    <span className="tag tag-blue project-category-badge">
                      {project.category}
                    </span>
                    <span className="project-category-icon-box">
                      <IconComponent size={16} />
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="project-card-title">
                    {project.title}
                  </h3>

                  {/* Description - Full Sentence Display */}
                  <p className="project-card-desc">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  {project.highlights && (
                    <div className="project-highlights-wrap">
                      {project.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="project-highlight-badge"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer: GitHub / Live Demo Links & Index */}
              <div className="project-card-footer">
                <div className="project-footer-links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-github-link"
                    >
                      <Github size={14} /> Source Code <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <span className="project-internal-note">
                      Internal Project
                    </span>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live-link"
                    >
                      Live Demo <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
                <span className="project-index-badge">
                  Project {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </article>
          )
        })}
      </div>

      {/* Centered Controls for Mobile and Touch Devices */}
      <div className="projects-slider-controls">
        <div className="slider-controls-pill">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            className={`slider-nav-btn ${canScrollLeft ? 'slider-btn-active' : 'slider-btn-disabled'
              }`}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="slider-divider" />
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            className={`slider-nav-btn ${canScrollRight ? 'slider-btn-active' : 'slider-btn-disabled'
              }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
