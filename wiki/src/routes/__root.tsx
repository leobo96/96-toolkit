import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Header } from "../modules/home/widgets/Header";
import { Palette } from "../modules/home/widgets/Palette";
import { SkipLink } from "@leobo96/design-system/src/components/SkipLink";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import { Layout } from "@leobo96/design-system";
import { Ast } from "../modules/_shared/ui/ui";
import { basePath } from "../modules/_shared/data/data";
import { isLang, t, type Lang } from "../modules/_shared/lib/i18n";

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// runs on every page (in practice the /en/ and /it/ entries), reads the
// hash, maps it through the generated redirects.json (from
// scripts/renames.tsv) and replaces the location. Works identically on
// GitHub Pages and Vercel.
const SHIM = `(function(){var h=location.hash;if(!h||h.length<3||h[1]!=='/')return;var m=location.pathname.match(/^(.*?)\\\\/(en|it)\\\\/?$/);var base=m?m[1]:location.pathname.replace(/\\\\/$/,'');var lang=m?m[2]:'en';fetch(base+'/redirects.json').then(function(r){return r.json()}).then(function(map){var p=h.slice(2).replace(/\\\\.md$/,'');var parts=p.split('/');var target=null;if(parts[0]==='skills')target=map.skills[parts[1]];else if(parts[0]==='agents')target=map.agents[parts[1]];else if(parts[0]==='plugins')target=(parts[2]==='skills'&&parts[3])?map.skills[parts[3]]:map.plugins[parts[1]];else target=map.pages[p];if(target!==null&&target!==undefined)location.replace(base+'/'+lang+'/'+target)}).catch(function(){})})()`;
// Resolves the saved choice (light | dark | auto) into data-theme before first paint.
// The shared theme's dark: variant follows [data-theme="dark"] only, so Auto is
// resolved here from the OS preference, and re-resolved when it changes.
const THEME = `(function(){var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');function c(){try{var v=localStorage.getItem('wiki-theme');return v==='light'||v==='dark'?v:'auto'}catch(e){return'auto'}}function a(){var v=c();d.dataset.theme=v==='auto'?(m.matches?'dark':'light'):v}a();m.addEventListener('change',function(){if(c()==='auto')a()})})()`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content' },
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
      { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#EDE6DA' },
      { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#2D292E' },
      { name: 'color-scheme', content: 'light dark' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'icon', href: `${basePath()}/favicon.svg`, type: 'image/svg+xml' }],
  }),
  component: Root,
  notFoundComponent: () => (
    <section className="mx-auto flex max-w-measure flex-col gap-16 px-16 py-48">
      <Typography preset="sectionHeading" as="h1" id="page-title" tabIndex={-1}>
        96 Toolkit<Ast />
      </Typography>
      <p className="text-text-secondary">
        Not in the index. <a href={`${basePath()}/en/`}>home</a>
      </p>
    </section>
  ),
});

function Root() {
  const location = useLocation()
  const router = useRouter()
  // Internal <a href> links navigate client-side (no full reload). Modified
  // clicks, targets, downloads, other origins and non-wiki paths keep the browser default.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const u = new URL(a.href)
      const base = basePath()
      if (u.origin !== window.location.origin || !u.pathname.startsWith(`${base}/`)) return
      const to = u.pathname.slice(base.length)
      if (!/^\\/(en|it)\\//.test(to)) return
      if (to === window.location.pathname.slice(base.length) && u.hash) return
      e.preventDefault()
      router.navigate({ to: to as any, hash: u.hash.slice(1) || undefined })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [router])
  const seg = location.pathname.replace(basePath(), '').split('/').filter(Boolean)
  const lang: Lang = isLang(seg[0] || '') ? (seg[0] as Lang) : 'en'
  const s = t(lang)
  const first = useRef(true)
  // After a client-side navigation, move focus to the page title so keyboard and
  // screen-reader users land on the new content (not on the first load).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    document.getElementById('page-title')?.focus({ preventScroll: false })
  }, [location.pathname])
  return (
    <Layout
      lang={lang}
      headExtra={
        <>
          <meta name="theme-color" media="(prefers-color-scheme: light)" content="#EDE6DA" />
          <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#2D292E" />
          <meta name="color-scheme" content="light dark" />
          <HeadContent />
          <script dangerouslySetInnerHTML={{ __html: THEME }} />
          <script dangerouslySetInnerHTML={{ __html: SHIM }} />
        </>
      }
      bodyChrome={
        <>
          <SkipLink
            to="page-title"
            className="sr-only focus:not-sr-only focus:fixed focus:left-16 focus:top-8 focus:z-50 focus:bg-surface-page focus:px-16 focus:py-12 focus:text-text-primary focus:border focus:border-text-primary"
          >
            {t(lang).skipToContent}
          </SkipLink>
          <Header lang={lang} seg={seg} />
          <Palette lang={lang} />
        </>
      }
      bodyScripts={<Scripts />}
    >
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        <Outlet />
      </main>
      <footer className="flex flex-wrap gap-x-32 gap-y-8 border-t border-border-subtle px-16 py-24 font-mono text-13 text-text-secondary">
        <span>
          96 Toolkit<Ast /> — {s.by}
        </span>
        <span>
          <a href="https://github.com/leobo96/96-toolkit" target="_blank" rel="noreferrer">
            source
          </a>{' '}
          · MIT
        </span>
        <span>{s.container}</span>
      </footer>
    </Layout>
  );
}
