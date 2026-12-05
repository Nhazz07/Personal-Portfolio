import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, FileDown, X } from 'lucide-react'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import { useLanguage } from '../../hooks/useLanguage'

function ResumeModal({ isOpen, onClose }) {
  const { t } = useLanguage()

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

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
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-ink-soft p-4 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
          <h3
            id="resume-modal-title"
            className="font-display text-base font-semibold text-mist sm:text-lg"
          >
            {t('hero.resumeModalTitle')}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={Resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-mist transition-colors hover:border-violet"
            >
              <span>{t('hero.openInNewTab')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <a
              href={Resume}
              download="SUMPANHA.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-electric to-violet px-4 py-1.5 text-xs font-medium text-white shadow-[0_4px_14px_rgba(79,107,255,0.3)] transition-transform hover:scale-[1.02]"
            >
              <FileDown size={13} aria-hidden="true" />
              <span>{t('hero.downloadPdf')}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('accessibility.closeModal')}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-border-strong hover:text-mist"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="h-[74vh] w-full overflow-hidden rounded-xl border border-border bg-white">
          <iframe
            src={`${Resume}#view=FitH&navpanes=0`}
            title={t('hero.resumeModalTitle')}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ResumeModal
