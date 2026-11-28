import React, { useEffect } from 'react'
import { Award, X, ExternalLink, ArrowDownToLine } from 'lucide-react'
import '../styles/CertificateModal.css'

/**
 * CertificateModal Component
 * Accessible dialog window for inspecting course certificates,
 * issuing bodies, and downloading official documents.
 *
 * @param {{ certificate: Object|null, onClose: () => void }} props
 */
export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.removeProperty('overflow')
    }
  }, [certificate, onClose])

  if (!certificate) return null

  const displayImage = certificate.image || certificate.file
  const hasPdf = Boolean(certificate.pdfFile)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-card flex flex-col w-full max-w-3xl max-h-[92vh] rounded-2xl sm:rounded-3xl border border-blue-100 bg-white p-4 sm:p-6 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3 min-w-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand shadow-sm">
              <Award size={20} />
            </span>
            <div className="min-w-0">
              <h3 id="cert-modal-title" className="text-base sm:text-lg font-black text-slate-900 truncate">
                {certificate.title}
              </h3>
              <p className="text-xs font-semibold text-brand truncate">
                {certificate.issuer}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Certificate Visual Image */}
        <div className="relative flex-1 min-h-0 my-3 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-900/5 flex items-center justify-center p-1.5">
          <a
            href={certificate.pdfFile || displayImage}
            target="_blank"
            rel="noreferrer"
            title="Click to view full original document in new tab"
            className="flex items-center justify-center w-full h-full cursor-zoom-in"
          >
            <img
              src={displayImage}
              alt={certificate.title}
              className="max-h-[55vh] sm:max-h-[62vh] w-auto max-w-full object-contain rounded-lg shadow-sm"
            />
          </a>
        </div>

        {/* Footer Actions & Verification Links */}
        <div
          className={`pt-3 mt-1 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2.5 ${
            certificate.verificationUrl ? 'justify-between' : 'justify-end'
          }`}
        >
          {certificate.verificationUrl && (
            <div className="text-[11px] text-slate-500 text-center sm:text-left truncate w-full sm:w-auto">
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-brand hover:underline inline-flex items-center gap-1"
              >
                Verify online at {(() => {
                  try {
                    return new URL(certificate.verificationUrl).hostname.replace(/^www\./, '')
                  } catch {
                    return 'official issuer'
                  }
                })()} <ExternalLink size={11} />
              </a>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 w-full sm:w-auto">
            <a
              href={hasPdf ? certificate.pdfFile : displayImage}
              download
              className="btn-secondary flex-1 sm:flex-initial py-2 px-3 text-xs flex items-center justify-center gap-1.5"
            >
              <ArrowDownToLine size={13} /> {hasPdf ? 'Download PDF' : 'Download Image'}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
