import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
  useRouterState,
} from '@tanstack/react-router'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { WikiLayout } from '@leobo96/design-system/src/layout/WikiLayout/WikiLayout'
import { Ast } from '../modules/_shared/ui/ui'
import { basePath } from '../modules/_shared/data/data'
import { isLang, t } from '../modules/_shared/lib/i18n'
import { paletteSearch } from '../modules/_shared/lib/palette'
import { docsSidebar } from '../modules/_shared/lib/model'
import { ContentIcon } from '../modules/_shared/ui/ContentIcon'
import { UmamiScript } from '../modules/_shared/lib/tracking'
import { useCookieConsent } from '../modules/_shared/lib/cookie-consent'
import { CookieBanner } from '../modules/_shared/ui/CookieBanner'
import '../styles.css'

// WikiLayout is abstract: its wiki-specific dependencies are injected here at
// the route boundary, keeping the layout folder independent.
const Wiki = () => {
  const location = useLocation()
  const { consent } = useCookieConsent()
  const lost = useRouterState({ select: (s) => s.matches.some((m) => m.status === 'notFound' || m._notFound || m.globalNotFound) })
  const lang = location.pathname.split('/').includes('it') ? 'it' : 'en'
  return (
  <WikiLayout
    pathname={location.pathname}
    basePath={basePath}
    isLang={isLang}
    t={t}
    Ast={Ast}
    searchEntries={paletteSearch(lang)}
    resultIcon={(hit: any) => <ContentIcon icon={hit.icon} />}
    sidebar={docsSidebar(true)}
    frame={lost ? 'landing' : undefined}
    shim={SHIM}
    themeScript={THEME}
    navItems={[['docs', 'navDocs']]}
    siteName="96 Toolkit"
    openEvent="wiki:open-palette"
    sourceUrl="https://github.com/leobo96/96-toolkit/edit/main/"
    headExtra={
      <>
        <meta name="color-scheme" content="light dark" />
        <HeadContent />
        {consent === true && <UmamiScript />}
      </>
    }
    bodyScripts={<Scripts />}
  >
    <Outlet />
    <CookieBanner lang={lang} />
  </WikiLayout>
  )
}

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// runs on every page (in practice the /en/ and /it/ entries), reads the
// hash, maps it through the generated redirects.json (from
// scripts/renames.tsv) and replaces the location. Works identically on
// GitHub Pages and Vercel.
const SHIM = `(function(){var h=location.hash;if(!h||h.length<3||h[1]!=='/')return;var m=location.pathname.match(/^(.*?)\\/(en|it)\\/?$/);var base=m?m[1]:location.pathname.replace(/\\/$/,'');var lang=m?m[2]:'en';fetch(base+'/redirects.json').then(function(r){return r.json()}).then(function(map){var p=h.slice(2).replace(/\\.md$/,'');var parts=p.split('/');var target=null;if(parts[0]==='skills')target=map.skills[parts[1]];else if(parts[0]==='agents')target=map.agents[parts[1]];else if(parts[0]==='plugins')target=(parts[2]==='skills'&&parts[3])?map.skills[parts[3]]:map.plugins[parts[1]];else target=map.pages[p];if(target!==null&&target!==undefined)location.replace(base+'/'+lang+'/'+target)}).catch(function(){})})()`;
// Light first (R-light-first): dark only when the visitor chose it. Applied before
// first paint; the shared theme's dark: variant follows [data-theme="dark"].
const THEME = `(function(){document.documentElement.classList.add('js');var v;try{v=localStorage.getItem('wiki-theme')}catch(e){}document.documentElement.dataset.theme=v==='dark'?'dark':'light';try{if(localStorage.getItem('cookie-consent'))document.documentElement.dataset.consent='set'}catch(e){}})()`;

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
      { property: 'og:url', content: 'https://96-toolkit.vercel.app/' },
      // Absolute URL: scrapers ignore relative og:image.
      { property: 'og:image', content: 'https://96-toolkit.vercel.app/logo.svg' },
      { name: 'theme-color', content: '#EDE6DA' },
      { name: 'color-scheme', content: 'light dark' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'icon', href: `${basePath()}/favicon.svg`, type: 'image/svg+xml' }],
  }),
  component: Wiki,
  notFoundComponent: () => <NotFound />,
});

function NotFound() {
  const lang = useLocation().pathname.split('/').includes('it') ? 'it' : 'en'
  const s = t(lang)
  return (
    <section className="mx-auto flex max-w-measure flex-col gap-16 px-16 py-48">
      <Typography preset="sectionHeading" weight="semibold" as="h1" id="page-title" tabIndex={-1}>
        96 Toolkit<Ast />
      </Typography>
      <p className="text-text-secondary">
        {s.notFound} <a href={`${basePath()}/${lang}/`}>{s.home}</a>
      </p>
    </section>
  )
}
