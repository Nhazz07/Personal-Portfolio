import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import ThemeToggle from '../UI/ThemeToggle'
import LanguageSwitcher from '../UI/LanguageSwitcher'
import { useLanguage } from '../../context/LanguageContext'

function Navbar() {
  const { t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileOpen])

  const closeMobile = () => setIsMobileOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
            isScrolled ? 'glass shadow-[0_8px_30px_rgba(0,0,0,0.25)]' : ''
          }`}
        >
          <a
            href="#home"
            className="font-display text-lg font-semibold tracking-tight text-mist"
          >
            Sum Panha<span className="text-gradient font-serif">.</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-mist-muted transition-colors hover:text-mist"
                >
                  {t(`nav.${link.key}`)}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2 text-sm font-medium text-mist transition-transform hover:scale-[1.03]"
            >
              {t('nav.talk')}
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitcher className="px-2 text-[11px]" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label={isMobileOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
              aria-expanded={isMobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-mist"
            >
              {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-6 mt-3 rounded-2xl glass px-6 py-6 md:hidden"
          >
            <ul className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMobile}
                    className="text-base text-mist-muted transition-colors hover:text-mist"
                  >
                    {t(`nav.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={closeMobile}
              className="mt-6 block rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2.5 text-center text-sm font-medium text-mist"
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
