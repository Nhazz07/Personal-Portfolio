import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useLanguage } from '../../context/LanguageContext'

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('accessibility.switchToLight') : t('accessibility.switchToDark')}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:text-mist hover:border-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet ${className}`}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

export default ThemeToggle
