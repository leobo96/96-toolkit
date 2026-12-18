import { useEffect, useRef, useState } from 'react'
import { t, type Lang } from '../../../shared/lib/i18n'

export type Heading = { id: string; title: string }

// Native hash links. The active item follows scroll (IntersectionObserver); a clicked
// item wins for one second, because the last short section can never reach the top.
export function OnThisPage({ lang, headings, variant }: { lang: Lang; headings: Heading[]; variant: 'rail' | 'dropdown' }) {
  const s = t(lang)
  const [active, setActive] = useState(headings[0]?.id ?? '')
  const lockUntil = useRef(0)
  useEffect(() => {
    if (headings.length < 2 || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '0% 0% -70% 0%' },
    )
    headings.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [headings])
  if (headings.length < 2) return null
  const list = (
    <ul className="flex flex-col">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? 'location' : undefined}
            onClick={() => {
              lockUntil.current = Date.now() + 1000
              setActive(h.id)
            }}
            className={`flex min-h-44 items-center border-l-2 px-12 text-16 no-underline ${
              active === h.id ? 'border-accent-text-small text-accent-text-small' : 'border-border-subtle text-text-secondary'
            }`}
          >
            {h.title}
          </a>
        </li>
      ))}
    </ul>
  )
  if (variant === 'dropdown')
    return (
      <details className="border border-border-subtle px-12 wide:hidden">
        <summary className="flex min-h-44 cursor-pointer items-center font-mono text-13 uppercase tracking-120 text-text-secondary">{s.onThisPage}</summary>
        {list}
      </details>
    )
  return (
    <nav aria-label={s.onThisPage} className="hidden w-toc shrink-0 wide:block">
      <div className="sticky top-header flex flex-col gap-8 py-24">
        <p className="font-mono text-13 uppercase tracking-120 text-text-secondary">{s.onThisPage}</p>
        {list}
      </div>
    </nav>
  )
}
