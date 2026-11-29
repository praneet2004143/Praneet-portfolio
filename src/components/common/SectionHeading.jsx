import React from 'react'

/**
 * SectionHeading Component
 * Standardized section title with optional icon, main heading and optional description.
 * Pure semantic classes for styling without eyebrow labels.
 *
 * @param {{ icon?: React.ElementType | React.ReactNode, title: string, description?: string }} props
 */
export default function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading-title">
        {Icon && (
          React.isValidElement(Icon) ? (
            Icon
          ) : (
            <Icon className="section-heading-icon" size={26} />
          )
        )}
        <span>{title}</span>
      </h2>
      <div className="section-heading-line" aria-hidden="true" />

      {description && (
        <p className="section-heading-description">
          {description}
        </p>
      )}
    </div>
  )
}
