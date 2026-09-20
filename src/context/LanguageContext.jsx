import { createContext, useContext, useEffect, useState } from 'react'
import en from '../translations/en'
import km from '../translations/km'

const LANGUAGE_STORAGE_KEY = 'language'
const LANGUAGE_DOCUMENT_CODES = { en: 'en', km: 'km' }
const translations = { en, km }
const LanguageContext = createContext(null)

function getInitialLanguage() {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return stored === 'km' || stored === 'en' ? stored : 'en'
}

function getValue(dictionary, path) {
  return path.split('.').reduce((value, key) => value?.[key], dictionary)
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = LANGUAGE_DOCUMENT_CODES[language]
    document.title = language === 'km'
      ? 'Nhazz — អ្នកអភិវឌ្ឍ Full Stack'
      : 'Nhazz — Full Stack Developer'
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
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

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
