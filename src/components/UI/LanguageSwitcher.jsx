import { useLanguage } from '../../hooks/useLanguage'

function LanguageSwitcher({ className = '' }) {
  const { language, toggleLanguage, t } = useLanguage()
  const isKhmer = language === 'km'
  const nextLanguageLabel = isKhmer
    ? t('language.switchToEnglish')
    : t('language.switchToKhmer')

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={nextLanguageLabel}
      title={nextLanguageLabel}
      className={`inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-border px-3 font-mono text-xs transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-violet ${className}`}
    >
      <span className={isKhmer ? 'text-mist-faint' : 'font-semibold text-mist'}>EN</span>
      <span className="text-mist-faint">/</span>
      <span className={isKhmer ? 'font-semibold text-mist' : 'text-mist-faint'}>KH</span>
    </button>
  )
}

export default LanguageSwitcher
