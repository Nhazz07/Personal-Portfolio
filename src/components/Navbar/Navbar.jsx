import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import ThemeToggle from '../UI/ThemeToggle'
import LanguageSwitcher from '../UI/LanguageSwitcher'
import { useLanguage } from '../../hooks/useLanguage'

function Navbar() {
  const { t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('work')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMobileOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileOpen])

  const closeMobile = () => setIsMobileOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            isScrolled
              ? 'glass-strong shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
              : 'border border-transparent'
          }`}
        >
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-mist">
              Sum Panha<span className="text-gradient">.</span>
            </span>
            <span className="hidden font-mono text-[11px] text-mist-faint sm:inline">
              / {t('nav.location')}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      isActive ? 'text-mist' : 'text-mist-muted hover:text-mist'
                    }`}
                  >
                    {t(`nav.${link.key}`)}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-linear-to-r from-electric to-violet" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-2.5 md:flex">
            <LanguageSwitcher />
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-full bg-linear-to-r from-electric to-violet px-4 py-2 text-xs font-medium text-white shadow-[0_6px_18px_rgba(79,107,255,0.28)] transition-transform hover:scale-[1.02]"
            >
              {t('nav.talk')}
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitcher className="px-2.5 text-[11px]" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label={isMobileOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
              aria-expanded={isMobileOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-mist"
            >
              {isMobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </div>

      {/* High-opacity mobile drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="glass-strong mx-6 mt-2.5 rounded-2xl px-5 py-5 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMobile}
                      className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-violet/15 text-mist'
                          : 'text-mist-muted hover:bg-border hover:text-mist'
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </a>
                  </li>
                )
              })}
            </ul>
            <a
              href="#contact"
              onClick={closeMobile}
              className="mt-4 block rounded-full bg-linear-to-r from-electric to-violet px-5 py-2.5 text-center text-sm font-medium text-white"
            >
              {t('nav.talk')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
