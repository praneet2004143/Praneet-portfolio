import React from 'react'
import '../../styles/SectionHeading.css'

/**
 * SectionHeading Component
 * Standardized section title with optional icon, main heading and optional description.
 *
 * @param {{ icon?: React.ElementType | React.ReactNode, eyebrow?: string, title: string, description?: string }} props
 */
export default function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="section-heading mb-6">
      {/* Main Section Title */}
      <h2 className="section-heading-title flex items-center gap-2.5 text-2xl font-black tracking-tight sm:text-3xl">
        {Icon && (
          React.isValidElement(Icon) ? (
            Icon
          ) : (
            <Icon className="section-heading-icon text-brand shrink-0" size={26} />
          )
        )}
        <span>{title}</span>
      </h2>

      {/* Optional Description / Subheading */}
      {description && (
        <p className="section-heading-description mt-2 max-w-2xl text-sm leading-6">
          {description}
        </p>
      )}
    </div>
  )
}
