import { useLayoutEffect, useMemo, useState } from 'react'
import { ThemeContext } from './ThemeContext'

function getInitialPreference() {
  try {
    const saved = localStorage.getItem('auron_theme')
      || localStorage.getItem('auron_public_theme')
      || localStorage.getItem('fincrm_app_theme')
    if (saved === 'dark' || saved === 'light' || saved === 'system') return saved
  } catch { /* Storage may be disabled. */ }
  return 'system'
}

export default function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(getInitialPreference)
  const [systemTheme, setSystemTheme] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  const theme = preference === 'system' ? systemTheme : preference

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try { localStorage.setItem('auron_theme', preference) } catch { /* The current session still uses the selected theme. */ }
  }, [theme, preference])

  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const syncSystemTheme = (event) => setSystemTheme(event.matches ? 'light' : 'dark')
    if (media.addEventListener) media.addEventListener('change', syncSystemTheme)
    else media.addListener?.(syncSystemTheme)
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', syncSystemTheme)
      else media.removeListener?.(syncSystemTheme)
    }
  }, [])

  const value = useMemo(() => ({
    theme,
    setTheme: setPreference,
    preference,
    toggleTheme: () => setPreference(theme === 'dark' ? 'light' : 'dark'),
    useSystemTheme: () => setPreference('system'),
  }), [theme, preference])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
