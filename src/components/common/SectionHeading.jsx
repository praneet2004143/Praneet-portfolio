import React from 'react'

/**
 * SectionHeading Component
 * Standardized section title with optional icon, main heading and optional description.
 * Pure semantic classes for styling.
 *
 * @param {{ icon?: React.ElementType | React.ReactNode, eyebrow?: string, title: string, description?: string }} props
 */
export default function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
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

      {description && (
        <p className="section-heading-description">
          {description}
        </p>
      )}
    </div>
  )
}
