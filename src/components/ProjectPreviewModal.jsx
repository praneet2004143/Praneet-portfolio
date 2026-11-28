import React, { useEffect } from 'react'
import { X, ExternalLink } from 'lucide-react'

/**
 * ProjectPreviewModal
 * Displays a full-screen zoomed preview of a project's screenshot/interface,
 * with options to view in full resolution or open in a new tab.
 *
 * @param {{ project: Object|null, onClose: () => void }} props
 */
export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.removeProperty('overflow')
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-card flex flex-col w-full max-w-4xl max-h-[92vh] rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="min-w-0">
            <h3 id="preview-modal-title" className="text-base sm:text-lg font-normal text-slate-900 truncate">
              {project.title}
            </h3>
            <p className="text-xs font-normal text-brand truncate">
              {project.category} · {project.tag}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close image preview"
            onClick={onClose}
            className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Full Image View */}
        <div className="my-3 flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-xl bg-slate-900/5 p-1 border border-slate-200">
          <a
            href={project.image}
            target="_blank"
            rel="noreferrer"
            title="Click to open original high-resolution image in new tab"
            className="w-full h-full flex items-center justify-center cursor-zoom-in"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-auto h-auto max-h-[62vh] max-w-full object-contain rounded-lg shadow-sm"
            />
          </a>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-3 border-t border-slate-100 gap-2">
          <p className="text-xs text-slate-500 truncate w-full sm:w-auto">
            {project.description}
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <a
              href={project.image}
              target="_blank"
              rel="noreferrer"
              className="btn-primary py-2 px-3 text-xs inline-flex items-center gap-1.5"
            >
              <ExternalLink size={13} /> Open Full In New Tab
            </a>
            <button
              type="button"
              className="btn-secondary py-2 px-3 text-xs"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
