import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'

export const OPEN_EVENT = 'wiki:open-palette'

export type Lang = 'en' | 'it'

export type PaletteProps = {
  lang: Lang
  basePath: () => string
  t: (lang: Lang) => Record<string, string>
  searchEntries: (entries: any[], query: string, limit?: number) => any[]
}

const SUGGESTIONS = ['qa', 'use-case-bugfix', 'sign-off']

// Search palette on a native <dialog>: Ctrl/Cmd+K or "/" opens it, arrows move,
// Enter opens, Escape closes. Results are links with tabindex -1: the input owns focus.
// All wiki-specific data is injected via props so this file imports nothing from
// outside the layout folder.
export function Palette({ lang, basePath, t, searchEntries }: PaletteProps) {
  const s = t(lang)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [entries, setEntries] = useState<any[] | null>(null)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const router = useRouter()

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal()
    input.current?.focus()
    if (!entries)
      fetch(`${basePath()}/search-index.json`)
        .then((r) => r.json())
        .then(setEntries)
        .catch(() => setEntries([]))
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        open()
      } else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        open()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener(OPEN_EVENT, open)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener(OPEN_EVENT, open)
    }
  })

  const hits: any[] = q.trim() && entries ? searchEntries(entries, q, 8) : []
  const href = (h: any) => `${basePath()}/${lang}/${h.path}`
  const go = (h: any) => {
    dialog.current?.close()
    router.navigate({ to: href(h) })
  }

  return (
    <dialog
      ref={dialog}
      aria-label={s.paletteLabel}
      className="m-auto mt-64 w-full max-w-measure rounded-4 border border-border-subtle bg-surface-page p-0 text-text-primary backdrop:bg-surface-dark/60"
      onClose={() => {
        setQ('')
        setActive(0)
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
    >
      <div className="flex flex-col gap-12 p-16">
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="palette-results"
          aria-activedescendant={hits.length > 0 ? `palette-opt-${active}` : undefined}
          aria-label={s.paletteLabel}
          placeholder={s.palettePlaceholder}
          value={q}
          className="min-h-44 w-full rounded-2 border border-border-subtle bg-surface-page px-12 font-mono text-16 text-text-primary"
          onChange={(e) => {
            setQ(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((a) => Math.min(a + 1, Math.max(hits.length - 1, 0)))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            } else if (e.key === 'Enter' && hits[active]) {
              e.preventDefault()
              go(hits[active])
            }
          }}
        />
        <ul id="palette-results" role="listbox" aria-label={s.paletteLabel} className="flex flex-col">
          {hits.map((h, i) => (
            <li key={`${h.type}-${h.name}`} id={`palette-opt-${i}`} role="option" aria-selected={i === active}>
              <a
                tabIndex={-1}
                href={href(h)}
                className={`flex min-h-44 items-baseline justify-between gap-16 px-8 py-8 no-underline ${i === active ? 'bg-surface-card' : ''}`}
              >
                <span className="font-mono text-16 text-text-primary">{h.type === 'plugin' ? h.title : h.name}</span>
                <span className="font-mono text-13 text-text-secondary">
                  {h.type}
                  {h.plugin && h.type === 'skill' ? ` · ${h.plugin}` : ''}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {q.trim() && entries && hits.length === 0 ? (
          <div aria-live="polite" className="flex flex-col gap-8">
            <p className="text-text-secondary">{s.paletteEmpty}: “{q}”</p>
            <p className="font-mono text-13 text-text-secondary">{s.paletteSuggest}</p>
            <div className="flex flex-wrap gap-8">
              {SUGGESTIONS.map((x) => (
                <button
                  key={x}
                  type="button"
                  className="min-h-44 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-primary"
                  onClick={() => setQ(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <p className="font-mono text-13 text-text-secondary">{s.paletteHelp}</p>
      </div>
    </dialog>
  )
}
