import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
} from '@tanstack/react-router'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { WikiLayout } from '@leobo96/design-system/src/layout/WikiLayout/WikiLayout'
import { Ast } from '../modules/_shared/ui/ui'
import { basePath } from '../modules/_shared/data/data'
import { isLang, t } from '../modules/_shared/lib/i18n'
import { searchEntries } from '../modules/_shared/lib/search.js'
import { UmamiScript } from '../modules/_shared/lib/tracking'
import { useCookieConsent } from '../modules/_shared/lib/cookie-consent'
import { CookieBanner } from '../modules/_shared/ui/CookieBanner'
import '../styles.css'

// WikiLayout is abstract: its wiki-specific dependencies are injected here at
// the route boundary, keeping the layout folder independent.
const Wiki = () => {
  const location = useLocation()
  const { consent } = useCookieConsent()
  return (
  <WikiLayout
    pathname={location.pathname}
    basePath={basePath}
    isLang={isLang}
    t={t}
    Ast={Ast}
    searchEntries={searchEntries}
    shim={SHIM}
    themeScript={THEME}
    navItems={[
      ['start', 'navStart'],
      ['plugins', 'navPlugins'],
      ['concepts', 'navConcepts'],
      ['skills', 'navReference'],
      ['resources/faq', 'navResources'],
    ]}
    siteName="96 Toolkit"
    openEvent="wiki:open-palette"
    suggestions={['qa', 'use-case-bugfix', 'sign-off']}
    sourceUrl="https://github.com/leobo96/96-toolkit/edit/main/"
    headExtra={
      <>
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#EDE6DA" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#2D292E" />
        <meta name="color-scheme" content="light dark" />
        <HeadContent />
        {consent === true && <UmamiScript />}
      </>
    }
    bodyScripts={<Scripts />}
  >
    <CookieBanner />
    <Outlet />
  </WikiLayout>
  )
}

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// runs on every page (in practice the /en/ and /it/ entries), reads the
// hash, maps it through the generated redirects.json (from
// scripts/renames.tsv) and replaces the location. Works identically on
// GitHub Pages and Vercel.
const SHIM = `(function(){var h=location.hash;if(!h||h.length<3||h[1]!=='/')return;var m=location.pathname.match(/^(.*?)\\\\\\\\/(en|it)\\\\\\\\/?$/);var base=m?m[1]:location.pathname.replace(/\\\\\\\\/$/,'');var lang=m?m[2]:'en';fetch(base+'/redirects.json').then(function(r){return r.json()}).then(function(map){var p=h.slice(2).replace(/\\\\\\\\.md$/,'');var parts=p.split('/');var target=null;if(parts[0]==='skills')target=map.skills[parts[1]];else if(parts[0]==='agents')target=map.agents[parts[1]];else if(parts[0]==='plugins')target=(parts[2]==='skills'&&parts[3])?map.skills[parts[3]]:map.plugins[parts[1]];else target=map.pages[p];if(target!==null&&target!==undefined)location.replace(base+'/'+lang+'/'+target)}).catch(function(){})})()`;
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
  component: Wiki,
  notFoundComponent: () => (
    <section className="mx-auto flex max-w-measure flex-col gap-16 px-16 py-48">
      <Typography preset="sectionHeading" weight="semibold" as="h1" id="page-title" tabIndex={-1}>
        96 Toolkit<Ast />
      </Typography>
      <p className="text-text-secondary">
        Not in the index. <a href={`${basePath()}/en/`}>home</a>
      </p>
    </section>
  ),
});
