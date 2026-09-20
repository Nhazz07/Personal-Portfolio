import { Languages } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

function LanguageSwitcher({ className = '' }) {
  const { language, toggleLanguage, t } = useLanguage()
  const isKhmer = language === 'km'
  const currentLanguage = isKhmer ? t('language.khmer') : t('language.english')
  const nextLanguageLabel = isKhmer
    ? t('language.switchToEnglish')
    : t('language.switchToKhmer')

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={nextLanguageLabel}
      title={nextLanguageLabel}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-mist-muted transition-colors hover:border-border-strong hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet ${className}`}
    >
      <Languages size={15} aria-hidden="true" />
      <span aria-hidden="true">{isKhmer ? '🇰🇭' : '🇬🇧'}</span>
      <span>{currentLanguage}</span>
    </button>
  )
}

export default LanguageSwitcher
