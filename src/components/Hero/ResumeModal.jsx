import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, FileDown, X } from 'lucide-react'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import { useLanguage } from '../../hooks/useLanguage'

function ResumeModal({ isOpen, onClose }) {
  const { t } = useLanguage()
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] p-4 text-white shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <h3
            id="resume-modal-title"
            className="font-display text-base font-semibold text-white sm:text-lg"
          >
            {t('about.resumeModalTitle')}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={Resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <span>{t('about.openInNewTab')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <a
              href={Resume}
              download="SUMPANHA.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-4 py-1.5 text-xs font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)] transition-colors hover:bg-cobalt-hover"
            >
              <FileDown size={13} aria-hidden="true" />
              <span>{t('about.downloadPdf')}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('accessibility.closeModal')}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-white/35 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="h-[74vh] w-full overflow-hidden rounded-xl border border-white/10 bg-white">
          <iframe
            src={`${Resume}#view=FitH&navpanes=0`}
            title={t('about.resumeModalTitle')}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ResumeModal
