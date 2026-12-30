import React, { useEffect } from 'react'
import { Award, X, ExternalLink, ArrowDownToLine } from 'lucide-react'

/**
 * CertificateModal Component
 * Accessible dialog window for inspecting course certificates,
 * issuing bodies, and downloading official documents.
 * 100% semantic class names matching Profile.css.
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
      className="modal-overlay"
    >
      <div className="modal-card">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className={`modal-icon-box ${certificate.color || ''}`}>
              <Award size={20} />
            </span>
            <div className="modal-titles">
              <h3 id="cert-modal-title" className="modal-main-title">
                {certificate.title}
              </h3>
              <p className="modal-issuer-text">
                {certificate.issuer}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="modal-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Certificate Visual Image */}
        <div className="modal-preview-box">
          <a
            href={certificate.pdfFile || displayImage}
            target="_blank"
            rel="noreferrer"
            title="Click to view full original document in new tab"
            className="modal-preview-link"
          >
            <img
              src={displayImage}
              alt={certificate.title}
              className="modal-preview-img"
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>

        {/* Footer Actions & Verification Links */}
        <div className={`modal-footer ${certificate.verificationUrl ? 'modal-footer-between' : 'modal-footer-end'}`}>
          {certificate.verificationUrl && (
            <div className="modal-verify-wrap">
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="modal-verify-link"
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

          <div className="modal-download-wrap">
            <a
              href={hasPdf ? certificate.pdfFile : displayImage}
              download
              className="btn-secondary modal-download-btn"
            >
              <ArrowDownToLine size={13} /> {hasPdf ? 'Download PDF' : 'Download Image'}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
