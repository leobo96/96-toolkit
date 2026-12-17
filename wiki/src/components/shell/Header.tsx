import { Link } from '@tanstack/react-router'
import { basePath } from '../../lib/data'
import { t, type Lang } from '../../lib/i18n'
import { Ast } from '../ui'
import { OPEN_EVENT } from './Palette'
import { ThemeSelect } from './ThemeSelect'

const NAV = [
  ['start', 'navStart'],
  ['plugins', 'navPlugins'],
  ['concepts', 'navConcepts'],
  ['skills', 'navReference'],
  ['resources/faq', 'navResources'],
] as const

function NavLinks({ lang, current, s }: { lang: Lang; current: (key: string) => boolean; s: ReturnType<typeof t> }) {
  return (
    <>
      {NAV.map(([key, label]) => (
        <Link
          key={key}
          to={`/$lang/${key}` as any}
          params={{ lang } as any}
          aria-current={current(key) ? 'page' : undefined}
          className={`flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`}
        >
          {s[label]}
        </Link>
      ))}
    </>
  )
}

// seg: the current path split on "/", language first.
export function Header({ lang, seg }: { lang: Lang; seg: string[] }) {
  const s = t(lang)
  const section = seg[1] || ''
  const otherLang: Lang = lang === 'en' ? 'it' : 'en'
  const rest = seg.slice(1).join('/')
  const otherHref = `${basePath()}/${otherLang}/${rest}${rest ? '/' : ''}`
  const current = (key: string) => section === key.split('/')[0] || (key === 'skills' && section === 'agents')
  return (
    <>
    <header className="h-header sticky top-0 z-40 flex items-center gap-24 border-b border-border-subtle bg-surface-page px-16">
      <Link
        to="/$lang"
        params={{ lang }}
        aria-label="96 Toolkit — wiki home"
        className="font-serif text-24 font-semibold tracking-neg-5 text-text-primary no-underline"
      >
        96 Toolkit<Ast />
      </Link>
      <nav aria-label={s.primaryNav} className="hidden items-center gap-4 font-mono text-14 phone:flex">
        <NavLinks lang={lang} current={current} s={s} />
      </nav>
      <div className="ml-auto flex items-center gap-12">
        <button
          type="button"
          onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}
          className="flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-secondary"
        >
          <span>{s.searchButton}</span>
          <kbd className="font-mono text-13">{s.searchHint}</kbd>
        </button>
        <span className="hidden phone:inline">
          <ThemeSelect lang={lang} />
        </span>
        <a
          href={otherHref}
          hrefLang={otherLang}
          lang={otherLang}
          aria-label={`${s.languageLabel}: ${otherLang.toUpperCase()}`}
          className="flex min-h-44 items-center px-8 font-mono text-13 text-text-secondary"
        >
          {otherLang.toUpperCase()}
        </a>
      </div>
    </header>
      <div className="flex items-center gap-8 overflow-x-auto border-b border-border-subtle bg-surface-page px-16 font-mono text-14 phone:hidden">
        <nav aria-label={s.primaryNav} className="flex items-center gap-4">
          <NavLinks lang={lang} current={current} s={s} />
        </nav>
        <ThemeSelect lang={lang} />
      </div>
    </>
  )
}
