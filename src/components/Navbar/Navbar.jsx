import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import { useLanguage } from '../../hooks/useLanguage'

/** Cute minimal pixel buddy perched on top of the active navbar pill */
function NavMascot() {
  return (
    <motion.svg
      width="20"
      height="18"
      viewBox="0 0 20 18"
      fill="none"
      aria-hidden="true"
      animate={{ y: [0, -2.5, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 drop-shadow-[0_2px_6px_rgba(56,189,248,0.45)]"
    >
      <rect x="4" y="2" width="12" height="11" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.4" />
      <rect x="7" y="6" width="2" height="2.4" rx="1" fill="#0f172a" />
      <rect x="11" y="6" width="2" height="2.4" rx="1" fill="#0f172a" />
      <path d="M8.5 10.2C9.3 11 10.7 11 11.5 10.2" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="6.5" cy="14" r="1.4" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
      <circle cx="13.5" cy="14" r="1.4" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
    </motion.svg>
  )
}

function Navbar() {
  const { language, toggleLanguage, t } = useLanguage()
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const navLockUntilRef = useRef(0)

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))

    const updateActive = () => {
      if (Date.now() < navLockUntilRef.current) return

      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      if (docHeight - scrollBottom <= 48) {
        setActiveSection(ids[ids.length - 1])
        return
      }

      const triggerY = Math.min(280, window.innerHeight * 0.34)
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const handleHashChange = () => {
      const hashId = window.location.hash.replace('#', '')
      if (ids.includes(hashId)) {
        navLockUntilRef.current = Date.now() + 700
        setActiveSection(hashId)
      }
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleSelectNav = (id) => {
    navLockUntilRef.current = Date.now() + 700
    setActiveSection(id)
  }

  const isKhmer = language === 'km'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5 sm:px-6">
      {/* Desktop centered floating dark glass pill */}
      <div className="mx-auto hidden w-fit items-center gap-2 md:flex">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0b1220]/88 px-2 py-1.5 text-slate-300 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleSelectNav(id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-linear-to-r from-cobalt to-[#0284c7] shadow-[0_4px_16px_rgba(37,99,235,0.5)]"
                  >
                    <NavMascot />
                  </motion.span>
                )}
                {t(`nav.${link.key}`)}
              </a>
            )
          })}

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/15" />

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={isKhmer ? t('language.switchToEnglish') : t('language.switchToKhmer')}
            className="cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span className={isKhmer ? 'opacity-50' : 'font-semibold text-white'}>EN</span>
            <span className="mx-1 opacity-40">/</span>
            <span className={isKhmer ? 'font-semibold text-white' : 'opacity-50'}>KH</span>
          </button>
        </nav>
      </div>

      {/* Mobile compact floating dark pill bar */}
      <div className="mx-auto max-w-md md:hidden">
        <div className="flex items-center justify-between rounded-full border border-white/15 bg-[#0b1220]/90 px-4 py-2 text-slate-300 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <a
            href="#home"
            onClick={() => handleSelectNav('home')}
            className="font-display text-sm font-bold tracking-tight text-white"
          >
            Sum Panha<span className="text-[#38bdf8]">.</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={isKhmer ? t('language.switchToEnglish') : t('language.switchToKhmer')}
              className="cursor-pointer rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
            >
              {isKhmer ? 'ខ្មែរ' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label={isMobileOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
              aria-expanded={isMobileOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white"
            >
              {isMobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {isMobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/15 bg-[#0d1526]/95 p-3 text-white shadow-2xl backdrop-blur-xl">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const id = link.href.slice(1)
                const isActive = activeSection === id
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        handleSelectNav(id)
                        setIsMobileOpen(false)
                      }}
                      className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-linear-to-r from-cobalt to-[#0284c7] text-white'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
