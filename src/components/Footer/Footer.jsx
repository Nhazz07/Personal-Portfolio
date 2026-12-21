import { ArrowUp } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import { useLanguage } from '../../hooks/useLanguage'

function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/10 bg-[#070b14]/80 px-6 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a
            href="#home"
            className="font-display text-base font-bold tracking-tight text-white"
          >
            Sum Panha<span className="text-[#38bdf8]">.</span>
          </a>
          <p className="font-mono text-[11px] text-slate-400">
            © {year} {t('footer.rights')}
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-[#67e8f9]"
              >
                {t(`nav.${link.key}`)}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleBackToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-[#38bdf8]/50 hover:text-[#67e8f9]"
        >
          <span>{t('footer.backToTop')}</span>
          <ArrowUp size={12} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}

export default Footer
