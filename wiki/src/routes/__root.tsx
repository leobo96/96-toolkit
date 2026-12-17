import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useLocation,
} from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { Ast } from '../components/ui'
import { basePath } from '../lib/data'
import { isLang, t, type Lang } from '../lib/i18n'
// @ts-ignore plain-JS module shared with scripts/verify.mjs
import { searchEntries } from '../lib/search.js'
import '../styles.css'

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// runs on every page (in practice the /en/ and /it/ entries), reads the
// hash, maps it through the generated redirects.json (from
// scripts/renames.tsv) and replaces the location. Works identically on
// GitHub Pages and Vercel.
const SHIM = `(function(){var h=location.hash;if(!h||h.length<3||h[1]!=='/')return;var m=location.pathname.match(/^(.*?)\\/(en|it)\\/?$/);var base=m?m[1]:location.pathname.replace(/\\/$/,'');var lang=m?m[2]:'en';fetch(base+'/redirects.json').then(function(r){return r.json()}).then(function(map){var p=h.slice(2).replace(/\\.md$/,'');var parts=p.split('/');var target=null;if(parts[0]==='skills')target=map.skills[parts[1]];else if(parts[0]==='agents')target=map.agents[parts[1]];else if(parts[0]==='plugins')target=(parts[2]==='skills'&&parts[3])?map.skills[parts[3]]:map.plugins[parts[1]];else target=map.pages[p];if(target!==null&&target!==undefined)location.replace(base+'/'+lang+'/'+target)}).catch(function(){})})()`
// Resolves the saved choice (light | dark | auto) into data-theme before first paint.
// The shared theme's dark: variant follows [data-theme="dark"] only, so Auto is
// resolved here from the OS preference, and re-resolved when it changes.
const THEME = `(function(){var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');function c(){try{var v=localStorage.getItem('wiki-theme');return v==='light'||v==='dark'?v:'auto'}catch(e){return'auto'}}function a(){var v=c();d.dataset.theme=v==='auto'?(m.matches?'dark':'light'):v}a();m.addEventListener('change',function(){if(c()==='auto')a()})})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: '96 Toolkit* — wiki' },
      {
        name: 'description',
        content:
          'A dev toolkit of AI plugins by Leonardo Bonaventura. Install what you need.',
      },
      { property: 'og:title', content: '96 Toolkit* — wiki' },
      {
        property: 'og:description',
        content:
          'A dev toolkit of AI plugins by Leonardo Bonaventura. Install what you need.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://leobo96.github.io/96-toolkit/' },
      // Absolute URL: scrapers ignore relative og:image.
      { property: 'og:image', content: 'https://leobo96.github.io/96-toolkit/logo.svg' },
      { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#F7F3EE' },
      { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#2D292E' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'icon', href: `${basePath()}/favicon.svg`, type: 'image/svg+xml' }],
  }),
  component: Root,
  notFoundComponent: () => (
    <main className="page">
      <aside className="margin" />
      <section>
        <h1>96 Toolkit<Ast /></h1>
        <p className="note">Not in the index. <a href={`${basePath()}/en/`}>home</a></p>
      </section>
    </main>
  ),
})

function HeaderSearch({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [q, setQ] = useState('')
  const [entries, setEntries] = useState<any[] | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') setQ('')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  const ensureLoaded = () => {
    if (entries) return
    fetch(`${basePath()}/search-index.json`)
      .then((r) => r.json())
      .then(setEntries)
      .catch(() => setEntries([]))
  }
  const hits = q && entries ? searchEntries(entries, q, 10) : []
  return (
    <span className="head-search">
      <input
        ref={inputRef}
        type="search"
        value={q}
        placeholder={s.searchShort}
        aria-label={s.searchPlaceholder}
        onFocus={ensureLoaded}
        onChange={(e) => {
          ensureLoaded()
          setQ(e.target.value)
        }}
      />
      {q && entries ? (
        <span className="search-results" aria-live="polite">
          <ol className="index">
            {hits.map((h: any) => (
              <li key={`${h.type}-${h.name}`}>
                <a className="name mono" href={`${basePath()}/${lang}/${h.path}`}>
                  {h.type === 'plugin' ? h.title : h.name}
                </a>
                <span className="tag">
                  {h.type}
                  {h.plugin && h.type === 'skill' ? ` · ${h.plugin}` : ''}
                </span>
              </li>
            ))}
            {hits.length === 0 ? (
              <li>
                <span className="tag">0 {s.results}</span>
              </li>
            ) : null}
          </ol>
        </span>
      ) : null}
    </span>
  )
}

function Root() {
  const location = useLocation()
  const seg = location.pathname.split('/').filter(Boolean)
  const lang: Lang = isLang(seg[0] || '') ? (seg[0] as Lang) : 'en'
  const section = seg[1] || ''
  const s = t(lang)
  const [theme, setTheme] = useState<string | null>(null)
  useEffect(() => {
    // Effective theme, not just the stored choice: with a dark OS
    // preference and no stored choice the page IS dark, so the button
    // must offer light (it previously said "dark" and switched to light).
    setTheme(
      document.documentElement.dataset.theme ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    )
  }, [])
  const otherLang: Lang = lang === 'en' ? 'it' : 'en'
  const otherPath = `/${otherLang}/${seg.slice(1).join('/')}${seg.length > 1 ? '/' : ''}`
  const nav = [
    ['01', s.plugins, 'plugins'],
    ['02', s.skills, 'skills'],
    ['03', s.agents, 'agents'],
    ['04', s.concepts, 'concepts'],
    ['05', s.start, 'start'],
  ] as const
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <script dangerouslySetInnerHTML={{ __html: SHIM }} />
      </head>
      <body>
        <div className="wrap">
          <header className="site">
            <Link className="brand" to="/$lang" params={{ lang }} aria-label="96 Toolkit — wiki home">
              <span className="brand-name">
                96 Toolkit<Ast />
              </span>
            </Link>
            <nav className="primary" aria-label="primary">
              {nav.map(([n, label, key]) => (
                <Link
                  key={key}
                  to={`/$lang/${key}` as any}
                  params={{ lang } as any}
                  className={section === key ? 'on' : ''}
                  aria-current={section === key ? 'page' : undefined}
                >
                  <b>{n}</b> {label}
                </Link>
              ))}
            </nav>
            <span className="head-right">
              <HeaderSearch lang={lang} />
              <span>
                {lang === 'en' ? 'en' : <a href={`${basePath()}/en/${seg.slice(1).join('/')}${seg.length > 1 ? '/' : ''}`} hrefLang="en">en</a>}
                {' / '}
                {lang === 'it' ? 'it' : <a href={`${basePath()}${otherPath}`} hrefLang="it">it</a>}
              </span>
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => {
                  const next = theme === 'dark' ? 'light' : 'dark'
                  document.documentElement.dataset.theme = next
                  try {
                    localStorage.setItem('wiki-theme', next)
                  } catch {}
                  setTheme(next)
                }}
              >
                {theme === 'dark' ? s.light : s.dark}
              </button>
            </span>
          </header>
          <Outlet />
          <footer className="site">
            <span>
              <span className="brand-name">96 Toolkit<Ast /></span> — {s.by}
            </span>
            <span>
              <a href="https://github.com/leobo96/96-toolkit" target="_blank" rel="noreferrer">
                source
              </a>{' '}
              · MIT
            </span>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  )
}
