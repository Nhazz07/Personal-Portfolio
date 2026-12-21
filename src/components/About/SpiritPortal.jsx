import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import {
  ArrowUpRight,
  Atom,
  ChevronLeft,
  ChevronRight,
  Crown,
  Flame,
  Palette,
  Sparkles,
  Swords,
  X,
} from 'lucide-react'
import { ANIME_CHARACTERS } from '../../data/animeCharacters'
import { useLanguage } from '../../hooks/useLanguage'
import CharacterCardFX from './CharacterCardFX'
import './SpiritPortal.css'

const MODE_ICONS = {
  gin: Sparkles,
  naruto: Flame,
  senku: Atom,
  moriarty: Crown,
  kit: Palette,
  ichigo: Swords,
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function buildThemeStyle(character) {
  const { theme } = character
  return {
    '--spirit-accent': theme.accent,
    '--spirit-accent-2': theme.accent2,
    '--spirit-accent-soft': theme.accentSoft,
    '--spirit-muted': theme.muted,
    '--spirit-border': theme.border,
    '--spirit-border-strong': theme.borderStrong,
    '--spirit-glow': theme.glow,
    '--spirit-surface-tint': theme.surfaceTint,
    '--spirit-aura': theme.aura,
    '--spirit-btn-from': theme.btnFrom,
    '--spirit-btn-to': theme.btnTo,
    '--spirit-btn-shadow': theme.btnShadow,
    '--spirit-badge-bg': theme.badgeBg,
    '--spirit-ring-color': theme.ringColor,
    '--spirit-orb-color': theme.orbColor,
    '--spirit-panel-bg': theme.panelBg,
    '--spirit-portal-pos': character.portalPosition,
  }
}

function SpiritDialog({ activeIndex, onSelectIndex, onClose }) {
  const { t } = useLanguage()
  const dialogRef = useRef(null)
  const shellRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const pointerDownOutsideRef = useRef(false)
  const touchStartRef = useRef(null)

  const titleId = useId()
  const descriptionId = useId()
  const reducedMotion = useReducedMotion()
  const isPresent = useIsPresent()

  const [direction, setDirection] = useState(1)

  // Smooth spring-driven 3D holographic card tilt (zero re-renders on pointermove)
  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 22, mass: 0.6 })
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 22, mass: 0.6 })

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const requestClose = useCallback(() => {
    if (!isPresent) return
    onCloseRef.current()
  }, [isPresent])

  const goToCharacter = useCallback(
    (nextIndex, explicitDirection) => {
      const count = ANIME_CHARACTERS.length
      const wrapped = ((nextIndex % count) + count) % count
      if (wrapped === activeIndex) return
      const computedDir =
        explicitDirection ?? (wrapped > activeIndex ? 1 : -1)
      setDirection(computedDir)
      onSelectIndex(wrapped)
    },
    [activeIndex, onSelectIndex],
  )

  const handlePrev = useCallback(() => {
    goToCharacter(activeIndex - 1, -1)
  }, [activeIndex, goToCharacter])

  const handleNext = useCallback(() => {
    goToCharacter(activeIndex + 1, 1)
  }, [activeIndex, goToCharacter])

  // Native <dialog> modal lifecycle with React 19 StrictMode safety
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const opener = document.activeElement
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      if (dialog.open) {
        dialog.close()
      }
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      }
    }
  }, [])

  const handleDialogPointerDown = (event) => {
    const shell = shellRef.current
    pointerDownOutsideRef.current = Boolean(
      shell && !shell.contains(event.target),
    )
  }

  const handleDialogClick = (event) => {
    const shell = shellRef.current
    if (
      pointerDownOutsideRef.current &&
      shell &&
      !shell.contains(event.target)
    ) {
      requestClose()
    }
    pointerDownOutsideRef.current = false
  }

  const handleDialogKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
      return
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
      return
    }
    if (event.key >= '1' && event.key <= String(ANIME_CHARACTERS.length)) {
      const targetIndex = Number(event.key) - 1
      event.preventDefault()
      goToCharacter(targetIndex)
      return
    }
    if (event.key !== 'Tab') return

    const focusables = Array.from(
      event.currentTarget.querySelectorAll(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null)

    if (focusables.length === 0) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (event.shiftKey) {
      if (active === first || !event.currentTarget.contains(active)) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || !event.currentTarget.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }

  const handleShellPointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const shell = shellRef.current
    if (!shell) return
    const rect = shell.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    rawTiltY.set((px - 0.5) * 7)
    rawTiltX.set((0.5 - py) * 6)
    shell.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    shell.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const handleShellPointerLeave = () => {
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return
    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || event.changedTouches.length === 0) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) handleNext()
      else handlePrev()
    }
  }

  const character = ANIME_CHARACTERS[activeIndex] || ANIME_CHARACTERS[0]
  const copy = t(`spirit.characters.${character.id}`)
  const ModeIcon = MODE_ICONS[character.id] || Sparkles
  const themeStyle = buildThemeStyle(character)
  const totalLabel = String(ANIME_CHARACTERS.length).padStart(2, '0')

  const artVariants = {
    initial: (dir) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir * character.motion.enterX,
            scale: 0.94,
            rotate: dir * character.motion.enterRotate,
          },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: reducedMotion
        ? { duration: 0.15 }
        : {
            duration: character.motion.artDuration,
            ease: [0.16, 1, 0.3, 1],
          },
    },
    exit: (dir) =>
      reducedMotion
        ? { opacity: 0, transition: { duration: 0.12 } }
        : {
            opacity: 0,
            x: -dir * 30,
            scale: 0.95,
            transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
          },
  }

  const copyVariants = {
    initial: (dir) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir * 24,
            y: 8,
            scale: character.motion.enterScale,
          },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: reducedMotion
        ? { duration: 0.15 }
        : character.motion.transition,
    },
    exit: (dir) =>
      reducedMotion
        ? { opacity: 0, transition: { duration: 0.1 } }
        : {
            opacity: 0,
            x: -dir * 18,
            y: -6,
            transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
          },
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="spirit-dialog"
      style={themeStyle}
      data-exiting={!isPresent || undefined}
      data-character={character.id}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onPointerDown={handleDialogPointerDown}
      onClick={handleDialogClick}
      onKeyDown={handleDialogKeyDown}
    >
      <motion.div
        className="spirit-dialog-entrance"
        initial={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 34, scale: 0.88, rotateX: 10, filter: 'blur(8px)' }
        }
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          filter: 'blur(0px)',
        }}
        exit={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 14, scale: 0.95, filter: 'blur(4px)' }
        }
        transition={
          isPresent
            ? {
                type: 'spring',
                stiffness: 250,
                damping: 24,
                opacity: { duration: 0.2 },
                filter: { duration: 0.3 },
              }
            : { duration: reducedMotion ? 0.08 : 0.18 }
        }
      >
        <motion.div
          ref={shellRef}
          className="spirit-dialog-shell"
          style={
            reducedMotion
              ? undefined
              : { rotateX: tiltX, rotateY: tiltY }
          }
          onPointerMove={handleShellPointerMove}
          onPointerLeave={handleShellPointerLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Holographic cursor spotlight & themed ambient glow */}
          <span className="spirit-shell-sheen" aria-hidden="true" />
          <span className="spirit-shell-ambient" aria-hidden="true" />

          {/* Character-switch aura pulse */}
          {!reducedMotion && (
            <motion.span
              key={`pulse-${character.id}`}
              className="spirit-shell-pulse"
              aria-hidden="true"
              initial={{ opacity: 0.65, scale: 0.84 }}
              animate={{ opacity: 0, scale: 1.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            />
          )}

          {/* Fixed top-right close button */}
          <button
            ref={closeRef}
            type="button"
            className="spirit-close"
            onClick={requestClose}
            aria-label={t('accessibility.closeModal')}
          >
            <X size={18} aria-hidden="true" />
          </button>

          {/* Scrollable inner wrapper so mobile viewports stay crisp while close button stays pinned */}
          <div className="spirit-dialog-scroll">
            <div className="spirit-dialog-panel">
              {/* Left Artwork Pane — Full uncropped image fit over matching blurred ambient backdrop */}
              <div className="spirit-dialog-art">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={character.id}
                    custom={direction}
                    variants={artVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="spirit-dialog-art-stage"
                  >
                    {/* Blurred ambient atmospheric backdrop */}
                    <img
                      src={character.image}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                      className="spirit-dialog-art-backdrop"
                    />

                    {/* Full-size uncropped character artwork */}
                    <div
                      className={`spirit-dialog-art-frame${
                        character.isLandscape ? ' is-landscape' : ''
                      }`}
                    >
                      <motion.img
                        src={character.image}
                        alt={copy.portraitAlt}
                        width={character.width}
                        height={character.height}
                        decoding="async"
                        className="spirit-dialog-art-img"
                        animate={
                          reducedMotion
                            ? undefined
                            : { y: [0, -3.5, 0] }
                        }
                        transition={
                          reducedMotion
                            ? undefined
                            : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
                        }
                      />
                    </div>

                    <div className="spirit-dialog-art-vignette" aria-hidden="true" />

                    <CharacterCardFX
                      characterId={character.id}
                      reducedMotion={Boolean(reducedMotion)}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Top-left card index badge */}
                <div className="spirit-dialog-counter" aria-hidden="true">
                  <span>{character.indexLabel}</span>
                  <span className="spirit-counter-sep">/</span>
                  <span>{totalLabel}</span>
                </div>

                {/* Bottom-left character mode badge */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`mode-${character.id}`}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="spirit-dialog-art-label"
                  >
                    <ModeIcon size={13} aria-hidden="true" />
                    <span>{copy.mode}</span>
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Right Storytelling & Inspiration Copy Pane */}
              <div className="spirit-dialog-copy">
                <div className="spirit-dialog-copy-body">
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    <motion.div
                      key={`copy-${character.id}`}
                      custom={direction}
                      variants={copyVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="spirit-copy-stack"
                    >
                      <div className="spirit-meta-row">
                        <span className="spirit-eyebrow">{copy.eyebrow}</span>
                        <span className="spirit-trait-pill">{copy.trait}</span>
                      </div>

                      <h2 id={titleId} className="spirit-heading">
                        {copy.title}
                        <br />
                        <span className="spirit-heading-accent">
                          {copy.titleAccent}
                        </span>
                      </h2>

                      <p id={descriptionId} className="spirit-description">
                        {copy.description}
                      </p>

                      <blockquote className="spirit-quote">
                        “{copy.quote}”
                      </blockquote>

                      <div className="spirit-character-credit">
                        <span className="spirit-credit-name">{copy.name}</span>
                        <span className="spirit-credit-anime">{copy.anime}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Persistent Action Row: CTA + Prev/Next */}
                <div className="spirit-actions-row">
                  <button
                    type="button"
                    className="spirit-return"
                    onClick={requestClose}
                  >
                    <span>{t('spirit.back')}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>

                  <div className="spirit-nav-arrows">
                    <button
                      type="button"
                      className="spirit-arrow-btn"
                      onClick={handlePrev}
                      aria-label={t('spirit.prevCharacter')}
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="spirit-arrow-btn"
                      onClick={handleNext}
                      aria-label={t('spirit.nextCharacter')}
                    >
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Interactive 6-Character Selector Dock */}
            <div
              className="spirit-dock"
              role="tablist"
              aria-label={t('spirit.chooseCharacter')}
            >
              {ANIME_CHARACTERS.map((item, idx) => {
                const itemCopy = t(`spirit.characters.${item.id}`)
                const isActive = idx === activeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToCharacter(idx)}
                    className={`spirit-dock-item${isActive ? ' is-active' : ''}`}
                    style={{ '--dock-accent': item.theme.accent }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="spiritDockActive"
                        className="spirit-dock-active-bg"
                        transition={
                          reducedMotion
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                      />
                    )}
                    <span className="spirit-dock-avatar">
                      <img
                        src={item.image}
                        alt=""
                        width={item.width}
                        height={item.height}
                        style={{ objectPosition: item.thumbPosition }}
                      />
                    </span>
                    <span className="spirit-dock-meta">
                      <span className="spirit-dock-name">{itemCopy.shortName}</span>
                      <span className="spirit-dock-series">{itemCopy.anime}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </dialog>,
    document.body,
  )
}

function SpiritPortal() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Quietly preload all 6 character artworks so transitions never flash
  useEffect(() => {
    ANIME_CHARACTERS.forEach((char) => {
      const img = new Image()
      img.src = char.image
    })
  }, [])

  // Gentle auto-cycle on the portal preview when idle and modal is closed
  useEffect(() => {
    if (isOpen || isPaused || reducedMotion) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ANIME_CHARACTERS.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [isOpen, isPaused, reducedMotion])

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  const currentCharacter = ANIME_CHARACTERS[activeIndex] || ANIME_CHARACTERS[0]
  const currentCopy = t(`spirit.characters.${currentCharacter.id}`)
  const ModeIcon = MODE_ICONS[currentCharacter.id] || Sparkles
  const themeStyle = buildThemeStyle(currentCharacter)

  return (
    <div
      className="spirit-portal"
      style={themeStyle}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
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

          <span className="spirit-portrait">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={currentCharacter.id}
                src={currentCharacter.image}
                alt=""
                width={currentCharacter.width}
                height={currentCharacter.height}
                decoding="async"
                style={{ objectPosition: currentCharacter.portalPosition }}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.1, filter: 'blur(4px)' }
                }
                animate={{ opacity: 1, scale: 1.03, filter: 'blur(0px)' }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, filter: 'blur(4px)' }
                }
                transition={{
                  duration: reducedMotion ? 0.15 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </AnimatePresence>

            <span className="spirit-portrait-tag">
              <ModeIcon size={10} aria-hidden="true" />
              <span>{currentCopy.shortName}</span>
            </span>
          </span>

          <span className="spirit-orbit spirit-orbit-front" />
          <Sparkles className="spirit-spark spirit-spark-top" size={20} />
          <span className="spirit-spark spirit-spark-bottom">✧</span>
        </span>

        <span className="spirit-caption">{t('spirit.caption')}</span>
        <span className="spirit-enter">
          {t('spirit.enter')} <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <SpiritDialog
            key="spirit-dialog"
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default SpiritPortal
