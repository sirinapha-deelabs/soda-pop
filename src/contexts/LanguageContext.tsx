'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import type { Language } from '@/types'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: (text: { en: string; th: string }) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('th')

  useEffect(() => {
    const saved = localStorage.getItem('sodapop-lang') as Language | null
    if (saved === 'en' || saved === 'th') setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Language) => {
    setLangState(l)
    localStorage.setItem('sodapop-lang', l)
  }, [])

  const t = useCallback(
    (text: { en: string; th: string }) => text[lang],
    [lang]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
