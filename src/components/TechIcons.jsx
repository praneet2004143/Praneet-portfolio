import React from 'react'

/**
 * Authentic Brand Vector Icons for Tech Stack
 */

export function ReactIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 115 102" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="57.5" cy="51" rx="10.5" ry="10.5" fill="#00D8FF" />
      <ellipse cx="57.5" cy="51" rx="54" ry="20" stroke="#00D8FF" strokeWidth="5.5" fill="none" />
      <ellipse cx="57.5" cy="51" rx="54" ry="20" stroke="#00D8FF" strokeWidth="5.5" fill="none" transform="rotate(60 57.5 51)" />
      <ellipse cx="57.5" cy="51" rx="54" ry="20" stroke="#00D8FF" strokeWidth="5.5" fill="none" transform="rotate(120 57.5 51)" />
    </svg>
  )
}

export function NodeIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2.5L3.5 7.4v9.8L12 22.1l8.5-4.9V7.4L12 2.5z"
        fill="#339933"
        opacity="0.15"
      />
      <path
        d="M12 2.5L3.5 7.4v9.8L12 22.1l8.5-4.9V7.4L12 2.5z"
        stroke="#339933"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5v7h2.2v-3.7l2.8 3.7h2V8.5h-2.2v3.7L11 8.5H9z"
        fill="#215732"
      />
    </svg>
  )
}

export function ExpressIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12h7a3.5 3.5 0 0 0-3.5-3.5 3.5 3.5 0 0 0-3.5 3.5 3.5 3.5 0 0 0 3.5 3.5h3.5" />
      <path d="m14 8.5 6 7" />
      <path d="m20 8.5-6 7" />
    </svg>
  )
}

export function JavaIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 18c2.5 1 6.5 1 9-.5" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.5 20.5c3.5 1.2 9.5 1.2 13-.8" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 2.5c-1.5 2 1.5 3.5 0 5.5" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path d="M10.5 4.5c-1.5 2 1.5 3.5 0 5.5" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <path d="M5.5 15c4 1 11 1 14.5-1" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path d="M17.5 13.5c1.5 0 3-.5 3-2s-1.5-2-3-2" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function MySQLIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#00758F" strokeWidth="2" fill="#E6F4F8" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#00758F" strokeWidth="2" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#F29111" strokeWidth="2" />
      <circle cx="12" cy="18" r="1.5" fill="#00758F" />
    </svg>
  )
}

export function SupabaseIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 109 113" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M65.4 1.1c-1.5-.9-3.4-.2-4.1 1.4L1.7 85.3c-.9 1.7-.1 3.8 1.7 4.5 1.5.6 3.3.1 4.2-1.3l25.8-38.3h32.1c2 0 3.4-2 2.7-3.9L53.9 4.3 65.4 1.1z"
        fill="#3ECF8E"
      />
      <path
        d="M43.6 111.9c1.5.9 3.4.2 4.1-1.4l59.6-82.8c.9-1.7.1-3.8-1.7-4.5-1.5-.6-3.3-.1-4.2 1.3l-25.8 38.3H43.5c-2 0-3.4 2-2.7 3.9l14.3 42.4-11.5 2.8z"
        fill="#249361"
      />
    </svg>
  )
}

export function VSCodeIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.5 2.5L7.8 11.2 4 8.5 2 9.7l3.8 3.5L2 16.7l2 1.2 3.8-2.7 9.7 8.7L22 21.5V4.9l-4.5-2.4z"
        fill="#007ACC"
        opacity="0.12"
      />
      <path
        d="M17.5 2.5L7.8 11.2 4 8.5 2 9.7l3.8 3.5L2 16.7l2 1.2 3.8-2.7 9.7 8.7L22 21.5V4.9l-4.5-2.4z"
        stroke="#007ACC"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 6.5v13.4L9.5 13.2l8-6.7z"
        fill="#007ACC"
      />
    </svg>
  )
}

// Icon dictionary mapped by technology name
export const TECH_ICONS_MAP = {
  'React.js': ReactIcon,
  'Node.js': NodeIcon,
  'Express.js': ExpressIcon,
  'Java': JavaIcon,
  'MySQL': MySQLIcon,
  'Supabase': SupabaseIcon,
  'VS Code': VSCodeIcon,
}

/**
 * Dynamic TechIcon Component
 * Renders the brand vector icon for a given tech name.
 */
export function TechIcon({ name, className = 'h-7 w-7 transition-transform' }) {
  const IconComp = TECH_ICONS_MAP[name]
  if (!IconComp) return null
  return <IconComp className={className} />
}
