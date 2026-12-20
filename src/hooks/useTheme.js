import { useEffect, useLayoutEffect, useState } from 'react'

const STORAGE_KEY = 'qperu-theme'
const useClientEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function useTheme() {
  const [theme, setTheme] = useState('dark')
  useClientEffect(() => {
    function apply(value) {
      const mode = value === 'light' ? 'light' : 'dark'
      document.documentElement.dataset.theme = mode
      setTheme(mode)
    }
    apply(document.documentElement.dataset.theme)
    function sync(event) {
      if (event.key === STORAGE_KEY) apply(event.newValue)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function toggleTheme() {
    const mode = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = mode
    setTheme(mode)
    try { localStorage.setItem(STORAGE_KEY, mode) } catch { /* Preferencia de sesión. */ }
  }
  return { theme, toggleTheme }
}
