'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Language = 'DE' | 'EN'

const STORAGE_KEY = 'wow-lang'

const LocaleContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
} | null>(null)

function readStoredLanguage(): Language | null {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'EN' || stored === 'DE' ? stored : null
}

function browserLanguage(): Language {
  return navigator.language.toLowerCase().startsWith('en') ? 'EN' : 'DE'
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('DE')

  useEffect(() => {
    setLanguageState(readStoredLanguage() ?? browserLanguage())
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === 'EN' ? 'en' : 'de'
  }, [language])

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  const value = useMemo(() => ({ language, setLanguage }), [language])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}
