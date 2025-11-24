"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { translations, Language } from './translations'

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: any
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const SUPPORTED_LANGUAGES: Language[] = ['es', 'en', 'de', 'fr', 'pt']

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('es')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('language') as Language
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      setLanguageState(saved)
    } else {
      const browserLang = navigator.language.split('-')[0] as Language
      if (SUPPORTED_LANGUAGES.includes(browserLang)) {
        setLanguageState(browserLang)
      }
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
    window.dispatchEvent(new Event('languagechange'))
  }

  if (!mounted) {
    return <>{children}</>
  }

  const t = { ...translations.es, ...translations[language] }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }} key={language}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}
