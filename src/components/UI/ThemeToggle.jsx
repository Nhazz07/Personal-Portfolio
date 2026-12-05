import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('accessibility.switchToLight') : t('accessibility.switchToDark')}
      title={isDark ? t('accessibility.switchToLight') : t('accessibility.switchToDark')}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-border-strong hover:text-mist focus-visible:outline-2 focus-visible:outline-violet ${className}`}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

export default ThemeToggle
