import { useEffect, useState } from 'react'
import en from '../translations/en'
import km from '../translations/km'
import { LanguageContext } from './contexts'

const LANGUAGE_STORAGE_KEY = 'language'
const LANGUAGE_DOCUMENT_CODES = { en: 'en', km: 'km' }
const translations = { en, km }

function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return stored === 'km' || stored === 'en' ? stored : 'en'
  } catch {
    return 'en'
  }
}

function getValue(dictionary, path) {
  return path.split('.').reduce((value, key) => value?.[key], dictionary)
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = LANGUAGE_DOCUMENT_CODES[language]
    document.title =
      language === 'km'
        ? 'Sum Panha — អ្នកអភិវឌ្ឍ Backend និង Full-Stack'
        : 'Sum Panha — Backend & Full-Stack Developer'
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Ignore restricted storage errors in private browsing
    }
  }, [language])

  const setLanguageWithValidation = (nextLanguage) => {
    if (nextLanguage in translations) setLanguage(nextLanguage)
  }

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'en' ? 'km' : 'en'))
  }

  const t = (path) => getValue(translations[language], path) ?? getValue(en, path) ?? path

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: setLanguageWithValidation, toggleLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
