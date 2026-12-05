import { NAV_LINKS } from '../../constants/navLinks'
import { SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'

function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="shrink-0">
          <a href="#home" className="font-display text-lg font-bold tracking-tight text-mist">
            Sum Panha<span className="text-gradient">.</span>
          </a>
          <p className="mt-2 max-w-xs text-sm text-mist-muted">
            {t('footer.description')}
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 lg:flex-nowrap">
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

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              aria-label={label}
              title={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-violet/45 hover:text-mist"
            >
              <Icon size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-xs text-mist-faint">
        © {year} Sum Panha. {t('footer.builtWith')}
      </p>
    </footer>
  )
}

export default Footer
