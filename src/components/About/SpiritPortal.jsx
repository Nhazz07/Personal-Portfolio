import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import GinPortrait from '../../assets/images/gin.jpg'
import { useLanguage } from '../../hooks/useLanguage'
import './SpiritPortal.css'

function SpiritDialog({ onClose }) {
  const { t } = useLanguage()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = useId()
  const descriptionId = useId()
  const reducedMotion = useReducedMotion()
  const isPresent = useIsPresent()

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = document.activeElement
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      }
    }
  }, [])

  const handleBackdropClick = (event) => {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
  }

  const handleDialogKeyDown = (event) => {
    if (event.key !== 'Tab') return
    const buttons = event.currentTarget.querySelectorAll('button')
    const first = buttons[0]
    const last = buttons[buttons.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="spirit-dialog"
      data-exiting={!isPresent || undefined}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={handleBackdropClick}
      onKeyDown={handleDialogKeyDown}
    >
      <motion.div
        className="spirit-dialog-panel"
        initial={reducedMotion ? { opacity: 0 } : {
          opacity: 0, y: 38, scale: 0.84, rotateX: 12, filter: 'blur(8px)',
        }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
        transition={isPresent
          ? { type: 'spring', stiffness: 240, damping: 23, opacity: { duration: 0.2 }, filter: { duration: 0.35 } }
          : { duration: reducedMotion ? 0 : 0.18 }}
      >
        <button
          ref={closeRef}
          type="button"
          className="spirit-close"
          onClick={onClose}
          aria-label={t('accessibility.closeModal')}
        >
          <X size={19} aria-hidden="true" />
        </button>

        <div className="spirit-dialog-art">
          <img src={GinPortrait} alt={t('spirit.portraitAlt')} width="470" height="652" />
          <span className="spirit-dialog-art-label"><Sparkles size={13} aria-hidden="true" /> {t('spirit.mode')}</span>
        </div>

        <div className="spirit-dialog-copy">
          <span className="spirit-eyebrow">{t('spirit.eyebrow')}</span>
          <h2 id={titleId}>{t('spirit.title')}<br /><span>{t('spirit.titleAccent')}</span></h2>
          <p id={descriptionId}>{t('spirit.description')}</p>
          <div className="spirit-character-credit"><span>GIN ICHIMARU</span><span>BLEACH</span></div>
          <button type="button" className="spirit-return" onClick={onClose}>
            {t('spirit.back')} <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </dialog>,
    document.body,
  )
}

function SpiritPortal() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="spirit-portal">
      <button
        type="button"
        className="spirit-trigger"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className="spirit-stage" aria-hidden="true">
          <span className="spirit-aura" />
          <span className="spirit-orbit spirit-orbit-back" />
          <span className="spirit-portrait"><img src={GinPortrait} alt="" width="470" height="652" loading="lazy" /></span>
          <span className="spirit-orbit spirit-orbit-front" />
          <Sparkles className="spirit-spark spirit-spark-top" size={21} />
          <span className="spirit-spark spirit-spark-bottom">✧</span>
        </span>
        <span className="spirit-caption">{t('spirit.caption')}</span>
        <span className="spirit-enter">{t('spirit.enter')} <ArrowUpRight size={14} aria-hidden="true" /></span>
      </button>

      <AnimatePresence>
        {isOpen && <SpiritDialog key="spirit-dialog" onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}

export default SpiritPortal
