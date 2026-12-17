import { createFileRoute, notFound } from '@tanstack/react-router'
import { Ast, FallbackNote, Install, PluginRow } from '../../components/ui'
import { hrefFor } from '../../components/docs/Sidebar'
import { data, pluginByName } from '../../lib/data'
import { curated } from '../../lib/curated'
import { isLang, t, type Lang } from '../../lib/i18n'
import { MARKETPLACE_COMMAND, installCommand } from '../../lib/model'

export const Route = createFileRoute('/$lang/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '96 Toolkit* — wiki' }] }),
  component: Home,
})

function Home() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const paths: Array<[string, string, string]> = [
    [s.start, s.pathStart, 'start/'],
    [s.browseByJob, '', '#jobs'],
    [s.navPlugins, s.pathPlugins, 'plugins/'],
  ]
  return (
    <div className="mx-auto flex max-w-page flex-col gap-48 px-16 py-48">
      <header className="flex max-w-measure flex-col gap-16">
        <h1 id="page-title" tabIndex={-1} className="font-serif text-sectionHeading outline-none">
          96 Toolkit<Ast />
        </h1>
        <p className="text-intro">{s.lede}</p>
        <p className="text-text-secondary">{s.sublede}</p>
        <Install lang={lang} command={`${MARKETPLACE_COMMAND} && ${installCommand('qa')}`} />
        <FallbackNote lang={lang} />
      </header>
      <section aria-labelledby="start-here" className="flex flex-col gap-16">
        <h2 id="start-here" className="font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">{s.homeStartHere}</h2>
        <ul className="grid grid-cols-thirds gap-16">
          {paths.map(([title, sub, href]) => (
            <li key={href}>
              <a
                href={href.startsWith('#') ? href : hrefFor(lang, href)}
                className="flex min-h-44 flex-col gap-4 border border-border-subtle bg-surface-card p-16 text-text-primary no-underline"
              >
                <span className="font-serif text-entryTitleCompact">{title}</span>
                {sub ? <span className="text-text-secondary">{sub}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="jobs" aria-labelledby="jobs-title" className="flex max-w-measure flex-col gap-16">
        <h2 id="jobs-title" className="scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">{s.browseByJob}</h2>
        <ul className="flex flex-col">
          {data.jobs.map(([label, plugin, skill]: [string, string, string | null]) => (
            <li key={label}>
              <a
                href={hrefFor(lang, skill ? `plugins/${plugin}/skills/${skill}/` : `plugins/${plugin}/`)}
                className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle py-12 text-text-primary no-underline"
              >
                <span>{curated(lang, label, label)}</span>
                <span className="shrink-0 font-mono text-13 text-text-secondary">{skill ? plugin : `${plugin} · ${s.noGuideYet}`}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="by-purpose" aria-labelledby="by-purpose-title" className="flex flex-col gap-24">
        <h2 id="by-purpose-title" className="font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">{s.pluginsByPurpose}</h2>
        {data.groups.map((g: any) => (
          <div key={g.id} className="flex flex-col gap-8">
            <h3 className="font-serif text-entryTitleCompact">{curated(lang, g.id, g.title)}</h3>
            <ul>
              {g.plugins.map((name: string) => (
                <PluginRow key={name} lang={lang} plugin={pluginByName[name]} />
              ))}
            </ul>
          </div>
        ))}
        <p className="font-mono text-13 text-text-secondary">{s.ownerLine}</p>
        {lang === 'it' ? <p className="font-mono text-13 text-text-secondary">{s.dataInEnglish}</p> : null}
        <p className="font-mono text-13 text-text-secondary">{s.history}</p>
      </section>
    </div>
  )
}
