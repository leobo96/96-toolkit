import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage, H2 } from '../../../../components/docs/DocsPage'
import { hrefFor } from '../../../../components/docs/Sidebar'
import { FallbackNote, Install } from '../../../../components/ui'
import { basePath, data as wikiData, pluginByName } from '../../../../lib/data'
import { isLang, t, type Lang } from '../../../../lib/i18n'
import { installCommand, pluginSidebar } from '../../../../lib/model'

export const Route = createFileRoute('/$lang/plugins/$plugin/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const plugin = pluginByName[params.plugin]
    if (!plugin) {
      // Old leo-* plugin ids get a static redirect page (Pages has no
      // server redirects); the map is generated into the loader data.
      const renames: Record<string, string> = wikiData.oldPluginRenames || {}
      const target = renames[params.plugin]
      if (!target) throw notFound()
      return { lang: params.lang as Lang, redirectTo: target }
    }
    return { lang: params.lang as Lang, plugin }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: loaderData?.plugin ? `${loaderData.plugin.displayName} — 96 Toolkit*` : '96 Toolkit*' },
      ...(loaderData?.redirectTo
        ? [{ httpEquiv: 'refresh', content: `0; url=${basePath()}/${loaderData.lang}/plugins/${loaderData.redirectTo}/` }]
        : []),
    ],
  }),
  component: PluginPage,
})

function PluginPage() {
  const data: any = Route.useLoaderData()
  const lang: Lang = data.lang
  const s = t(lang)
  if (data.redirectTo) {
    const href = `${basePath()}/${lang}/plugins/${data.redirectTo}/`
    return (
      <section className="mx-auto max-w-measure px-16 py-48">
        <p className="font-mono text-13 text-text-secondary">
          {s.redirecting} <a href={href}>{data.redirectTo}@96-toolkit</a>
        </p>
      </section>
    )
  }
  const p = data.plugin
  const sec = p.sections
  const contents: Array<[string, string, number | null]> = []
  if (sec.startHere) contents.push([s.groupGetStarted, `plugins/${p.name}/get-started/`, null])
  if (sec.guides.length) contents.push([s.groupGuides, `plugins/${p.name}/skills/${sec.guides[0]}/`, sec.guides.length])
  if (sec.concepts.length) contents.push([s.groupConcepts, `concepts/${sec.concepts[0]}/`, sec.concepts.length])
  if (sec.reference.length) contents.push([s.groupReference, `plugins/${p.name}/skills/${[...sec.reference].sort()[0]}/`, sec.reference.length])
  if (sec.agents.length) contents.push([s.groupAgents, `agents/${sec.agents[0]}/`, sec.agents.length])
  const headings = [
    { id: 'install', title: s.install },
    { id: 'purpose', title: s.purpose },
    ...(contents.length ? [{ id: 'contents', title: s.contentsTitle }] : []),
    ...(p.name === 'guard' ? [{ id: 'hooks', title: s.hooks }] : []),
  ]
  return (
    <DocsPage
      lang={lang}
      sidebar={pluginSidebar(p)}
      href={`plugins/${p.name}/`}
      crumbs={[{ title: s.navPlugins, href: 'plugins/' }, { title: p.displayName }]}
      type={s.typeOverview}
      where={[[s.whereLabelPlugin, `${p.name}@96-toolkit`], [s.whereLabelType, p.ownerOnly ? 'owner' : p.kind]]}
      title={p.displayName}
      updated={null}
      edit=".claude-plugin/marketplace.json"
      tracked={false}
      headings={headings}
    >
      <FallbackNote lang={lang} />
      <section className="flex flex-col gap-16">
        <H2 id="install">{s.install}</H2>
        {p.ownerOnly ? (
          <p className="text-text-secondary">{s.noInstallOwner} ({p.ownerPieceCount} {s.ownerPieces}.)</p>
        ) : (
          <Install lang={lang} command={installCommand(p.name)} />
        )}
      </section>
      <section className="flex flex-col gap-16">
        <H2 id="purpose">{s.purpose}</H2>
        <p className="text-intro">{p.description}</p>
        {p.note ? <p>{p.note}</p> : null}
        <p className="font-mono text-13 text-text-secondary">
          {p.skillCount} {s.skillsCount} · {sec.agents.length} {s.groupAgents.toLowerCase()} · {s.version} {p.version}
        </p>
      </section>
      {contents.length ? (
        <section className="flex flex-col gap-16">
          <H2 id="contents">{s.contentsTitle}</H2>
          <ul className="flex flex-col">
            {contents.map(([label, href, n]) => (
              <li key={label}>
                <a href={hrefFor(lang, href)} className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle no-underline">
                  <span>{label}</span>
                  {n ? <span className="font-mono text-13 text-text-secondary">{n}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {p.name === 'guard' ? (
        <section className="flex flex-col gap-16">
          <H2 id="hooks">{s.hooks}</H2>
          <ul className="flex flex-col font-mono text-14">
            {p.hooks.map((h: string) => (
              <li key={h} className="border-b border-border-subtle py-8">{h}</li>
            ))}
          </ul>
          <p className="font-mono text-13 text-text-secondary">
            + {p.oxCount} {s.oxlintRules} (<code>plugins/guard/oxlint-plugins</code>).
          </p>
        </section>
      ) : null}
    </DocsPage>
  )
}
