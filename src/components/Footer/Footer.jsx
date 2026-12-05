import { NAV_LINKS } from '../../constants/navLinks'
import { SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'

function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <a href="#top" className="font-display text-base font-bold tracking-tight text-mist">
            Sum Panha<span className="text-gradient">.</span>
          </a>
          <p className="mt-1.5 max-w-xs text-xs text-mist-muted">
            {t('footer.description')}
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:flex-nowrap">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs text-mist-muted transition-colors hover:text-mist"
              >
                {t(`nav.${link.key}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              aria-label={label}
              title={label}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-violet/45 hover:text-mist"
            >
              <Icon size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center font-mono text-[11px] text-mist-faint">
        © {year} Sum Panha · {t('footer.builtWith')}
      </p>
    </footer>
  )
}

export default Footer
