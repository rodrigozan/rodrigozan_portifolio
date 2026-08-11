import { createContext } from 'react'
import { content, type Locale } from '../data/content'

export type LanguageContextValue = {
  locale: Locale
  toggleLocale: () => void
  t: (typeof content)['pt']
}

export const LanguageContext = createContext<LanguageContextValue | null>(
  null,
)
