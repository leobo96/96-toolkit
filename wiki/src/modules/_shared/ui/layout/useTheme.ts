import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// The shared theme's dark: variant follows [data-theme="dark"] only, so Auto is
// resolved here (and in the early script in __root.tsx) from the OS preference.
function applyChoice(choice: 'light' | 'dark' | 'auto') {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = choice === 'auto' ? (dark ? 'dark' : 'light') : choice
}

const KEY = 'wiki-theme'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light')
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY)
      if (v === 'light' || v === 'dark') setTheme(v)
    } catch {}
    applyChoice(theme)
  }, [theme])
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return { theme, toggleTheme } as const
}
