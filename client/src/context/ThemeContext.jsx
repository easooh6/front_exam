import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.jsx'

export const THEMES = ['light', 'dark', 'contrast']
const STORAGE_KEY = 'theme'
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)'

const ThemeContext = createContext(null)

function getSystemTheme() {
  return window.matchMedia?.(DARK_SCHEME_QUERY).matches ? 'dark' : 'light'
}

function useSystemTheme() {
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    const mediaQuery = window.matchMedia?.(DARK_SCHEME_QUERY)
    if (!mediaQuery) return undefined
    const handleChange = () => setSystemTheme(getSystemTheme())
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return systemTheme
}

export function ThemeProvider({ children }) {
  const [savedTheme, setTheme] = useLocalStorage(STORAGE_KEY, null)
  const systemTheme = useSystemTheme()
  const theme = THEMES.includes(savedTheme) ? savedTheme : systemTheme

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
