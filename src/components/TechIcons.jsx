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

export function HTML5Icon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3l1.4 15.8L12 21l6.6-2.2L20 3H4z" fill="#E34F26" />
      <path d="M12 4.5v15l5.3-1.8L18.4 4.5H12z" fill="#EF652A" />
      <path d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.2h5.8l-.5 4.8-3.4 1-3.4-1-.2-2.3h2.1l.1 1.1 1.4.4 1.4-.4.2-2H8l-.5-6z" fill="#FFFFFF" />
    </svg>
  )
}

export function CSS3Icon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3l1.4 15.8L12 21l6.6-2.2L20 3H4z" fill="#1572B6" />
      <path d="M12 4.5v15l5.3-1.8L18.4 4.5H12z" fill="#33A9DC" />
      <path d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.1h5.8l-.5 4.9-3.4 1-3.4-1-.2-2.2h2.1l.1 1 1.4.4 1.4-.4.2-2H8l-.2-2h6l.2-1.8H7.7L7.5 7.5z" fill="#FFFFFF" />
    </svg>
  )
}

export function JavaScriptIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
      <path d="M10.8 14.5c0 1.9-.9 2.9-2.4 2.9-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.5 0 .8-.3.8-.9V10h1.6v4.5zm6.6 0c0 1.7-1.1 2.9-2.9 2.9-1.4 0-2.4-.6-2.9-1.7l1.3-.8c.3.6.8.9 1.5.9.7 0 1.2-.3 1.2-.8 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.5 1.1-2.5 2.7-2.5 1.2 0 2 .5 2.5 1.4l-1.2.8c-.3-.5-.7-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.4.8 1.2 1.1l.5.2c1.5.6 2.2 1.3 2.2 2.4z" fill="#0F172A" />
    </svg>
  )
}

export function TailwindIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.48 12 7 12z"
        fill="#06B6D4"
      />
    </svg>
  )
}

export function RestApiIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7l-4 5 4 5" />
      <path d="M16 7l4 5-4 5" />
      <path d="M13.5 5.5l-3 13" />
    </svg>
  )
}

export function JwtIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18" />
      <path d="M4.2 7.5l15.6 9" />
      <path d="M19.8 7.5l-15.6 9" />
      <circle cx="12" cy="12" r="2.5" fill="#EDE9FE" />
    </svg>
  )
}

export function RelationalSchemaIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="7" height="5" rx="1.2" fill="#ECFDF5" />
      <rect x="14" y="4" width="7" height="5" rx="1.2" fill="#ECFDF5" />
      <rect x="8.5" y="15" width="7" height="5" rx="1.2" fill="#ECFDF5" />
      <path d="M10 6.5h4" />
      <path d="M6.5 9v3.5a1.5 1.5 0 0 0 1.5 1.5h4v1" />
      <path d="M17.5 9v3.5a1.5 1.5 0 0 1-1.5 1.5h-4" />
    </svg>
  )
}

export function SqlQueriesIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
      <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0369A1" fontFamily="system-ui, sans-serif">SQL</text>
    </svg>
  )
}

export function GitIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.6 1.6 0 0 1 2 2l2.1 2.1a1.6 1.6 0 1 1-1 1l-2-2v5.1a1.6 1.6 0 1 1-1.3-.1V9.5a1.6 1.6 0 0 1-.9-2.1L8.3 5.3 2.6 11.1a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8z" fill="#F05032" />
    </svg>
  )
}

export function GitHubIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#0F172A" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

export function AzureDevOpsIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 6.5v11l-4.8 3.5-7.4-2.7v2.7L4.5 16l12.2 1V7.2L21 6.5z" fill="#0078D4" />
      <path d="M16.7 7.2L9.8 3 4.5 6.8 3 15.5l1.5.5V8.5l5.3-3.1 6.9 1.8z" fill="#38BDF8" />
    </svg>
  )
}

export function ViteIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 4.5L12.4 20a.5.5 0 0 1-.88 0L3 4.5a.5.5 0 0 1 .53-.73L12 5.3l8.47-1.53a.5.5 0 0 1 .53.73z" fill="#646CFF" />
      <path d="M15.8 3.2L10.3 4.3a.3.3 0 0 0-.24.28l-.34 5.7a.3.3 0 0 0 .37.31l1.53-.35a.3.3 0 0 1 .36.35l-.45 2.24a.3.3 0 0 0 .38.35l.95-.29a.3.3 0 0 1 .38.35l-.72 3.5a.2.2 0 0 0 .36.15l5.7-8.7a.3.3 0 0 0-.31-.46l-1.58.31a.3.3 0 0 1-.35-.38l1.03-3.57a.3.3 0 0 0-.35-.39z" fill="#FFCA28" />
    </svg>
  )
}

export function PythonIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.9 2.5c-2.6 0-4.4 1.1-4.4 3.2v2.2h4.5v.8H5.8c-1.8 0-3.3 1.4-3.3 3.9 0 2.5 1.4 3.9 3.3 3.9h1.8v-2.1c0-1.9 1.6-3.5 3.6-3.5h4.3c1.6 0 2.9-1.3 2.9-2.9V5.7c0-2.1-1.8-3.2-4.5-3.2h-2zm-1.6 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
        fill="#3776AB"
      />
      <path
        d="M12.1 21.5c2.6 0 4.4-1.1 4.4-3.2v-2.2H12v-.8h6.2c1.8 0 3.3-1.4 3.3-3.9 0-2.5-1.4-3.9-3.3-3.9h-1.8v2.1c0 1.9-1.6 3.5-3.6 3.5H8.5c-1.6 0-2.9 1.3-2.9 2.9v2.3c0 2.1 1.8 3.2 4.5 3.2h2zm1.6-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
        fill="#FFD43B"
      />
    </svg>
  )
}

export function PostgreSQLIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="7" rx="7.5" ry="3.2" fill="#E0F2FE" stroke="#336791" strokeWidth="1.9" />
      <path d="M4.5 7v5.5c0 1.77 3.36 3.2 7.5 3.2s7.5-1.43 7.5-3.2V7" stroke="#336791" strokeWidth="1.9" />
      <path d="M4.5 12.5V18c0 1.77 3.36 3.2 7.5 3.2s7.5-1.43 7.5-3.2v-5.5" stroke="#336791" strokeWidth="1.9" />
      <circle cx="15.5" cy="15.5" r="1.3" fill="#336791" />
    </svg>
  )
}

export function PostmanIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path d="M15.8 8.2L9.4 12.1l2.4 1.3-1.4 2.4 6.4-3.9-2.4-1.3 1.4-2.4z" fill="#FFFFFF" />
    </svg>
  )
}

export function SSMSIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="11" cy="6.5" rx="7" ry="2.8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <path d="M4 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" stroke="#DC2626" strokeWidth="1.8" />
      <path d="M4 11.5v5c0 1.55 3.13 2.8 7 2.8 1.5 0 2.9-.2 4-.5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17.5" cy="17.5" r="3.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
      <path d="M17.5 15.8v3.4M15.8 17.5h3.4" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// Icon dictionary mapped by technology name
export const TECH_ICONS_MAP = {
  'HTML5': HTML5Icon,
  'CSS3': CSS3Icon,
  'JavaScript': JavaScriptIcon,
  'React.js': ReactIcon,
  'Tailwind CSS': TailwindIcon,
  'Node.js': NodeIcon,
  'Express.js': ExpressIcon,
  'Python': PythonIcon,
  'Java': JavaIcon,
  'REST APIs': RestApiIcon,
  'JWT': JwtIcon,
  'MySQL': MySQLIcon,
  'PostgreSQL': PostgreSQLIcon,
  'Supabase': SupabaseIcon,
  'Relational Schemas': RelationalSchemaIcon,
  'SQL Queries': SqlQueriesIcon,
  'Git': GitIcon,
  'GitHub': GitHubIcon,
  'VS Code': VSCodeIcon,
  'Postman': PostmanIcon,
  'SSMS': SSMSIcon,
  'Azure DevOps': AzureDevOpsIcon,
  'Vite': ViteIcon,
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
