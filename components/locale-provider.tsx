'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Language = 'DE' | 'EN'

const LocaleContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
} | null>(null)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('DE')
  useEffect(() => {
    document.documentElement.lang = language === 'EN' ? 'en' : 'de'
  }, [language])
  const value = useMemo(() => ({ language, setLanguage }), [language])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}
