'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

export type Locale = 'zh' | 'en'

const STORAGE_KEY = 'talljack-locale'
const LOCALE_EVENT = 'talljack-locale-change'

function readStoredLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'zh'
}

function subscribeLocale(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      onStoreChange()
    }
  }
  window.addEventListener(LOCALE_EVENT, onStoreChange)
  window.addEventListener('storage', handleStorage)
  return () => {
    window.removeEventListener(LOCALE_EVENT, onStoreChange)
    window.removeEventListener('storage', handleStorage)
  }
}

function getServerLocale(): Locale {
  return 'zh'
}

interface LocaleContextValue {
  locale: Locale
  isZh: boolean
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'zh',
  isZh: true,
  setLocale: () => {},
  toggleLocale: () => {},
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    readStoredLocale,
    getServerLocale
  )

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(LOCALE_EVENT))
  }, [])

  const toggleLocale = useCallback(() => {
    const next: Locale = readStoredLocale() === 'zh' ? 'en' : 'zh'
    setLocale(next)
  }, [setLocale])

  const value = useMemo(
    () => ({
      locale,
      isZh: locale === 'zh',
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext)
}
