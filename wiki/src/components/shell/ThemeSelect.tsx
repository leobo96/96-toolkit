import { useEffect, useState } from 'react'
import { t, type Lang } from '../../shared/lib/i18n'

type Choice = 'light' | 'dark' | 'auto'
const KEY = 'wiki-theme'

// The shared theme's dark: variant follows [data-theme="dark"] only, so Auto is
// resolved here (and in the early script in __root.tsx) from the OS preference.
export function applyChoice(choice: Choice) {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = choice === 'auto' ? (dark ? 'dark' : 'light') : choice
}

export function ThemeSelect({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [choice, setChoice] = useState<Choice>('auto')
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY)
      if (v === 'light' || v === 'dark') setChoice(v)
    } catch {}
  }, [])
  return (
    <label className="inline-flex items-center gap-8 font-mono text-13 text-text-secondary">
      <span>{s.themeLabel}</span>
      <select
        className="min-h-44 rounded-2 border border-border-subtle bg-surface-page px-8 font-mono text-13 text-text-primary"
        value={choice}
        onChange={(e) => {
          const next = e.target.value as Choice
          setChoice(next)
          try {
            if (next === 'auto') localStorage.removeItem(KEY)
            else localStorage.setItem(KEY, next)
          } catch {}
          applyChoice(next)
        }}
      >
        <option value="light">{s.themeLight}</option>
        <option value="dark">{s.themeDark}</option>
        <option value="auto">{s.themeAuto}</option>
      </select>
    </label>
  )
}
