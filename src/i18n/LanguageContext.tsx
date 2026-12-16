import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react'
import { DICT_EN } from './dict-en'
import { DICT_ID } from './dict-id'
import { DICT_ZH } from './dict-zh'
import type { TranslationDictionary } from './schema'
import { LOCALE_META, type Locale } from './types'

const STORAGE_KEY = 'evid_portfolio_lang'

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  id: DICT_ID,
  en: DICT_EN,
  zh: DICT_ZH,
}

interface LanguageContextValue {
  lang: Locale
  setLang: (next: Locale) => void
  t: TranslationDictionary
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'id',
  setLang: () => undefined,
  t: DICT_ID,
})

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'id'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en' || saved === 'zh') return saved
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(readInitialLocale)

  const setLang = useCallback((next: Locale) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage write errors
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = LOCALE_META[lang].htmlLang
    document.documentElement.dataset.locale = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
