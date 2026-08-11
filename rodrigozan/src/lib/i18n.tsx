import { useEffect, useState, type ReactNode } from 'react'
import { content, type Locale } from '../data/content'
import { LanguageContext } from './languageContext'

const STORAGE_KEY = 'rodrigozan:locale'

function getInitialLocale(): Locale {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'en' ? 'en' : 'pt'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale)
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  function toggleLocale() {
    setLocale((current) => (current === 'pt' ? 'en' : 'pt'))
  }

  return (
    <LanguageContext.Provider
      value={{ locale, toggleLocale, t: content[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
