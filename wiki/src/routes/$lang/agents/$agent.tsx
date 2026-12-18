import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage, H2 } from '../../../features/docs/components/DocsPage'
import { hrefFor } from '../../../features/docs/components/Sidebar'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { FallbackNote } from '../../../shared/ui/ui'
import { agentByName, loadBody, pluginByName } from '../../../shared/data/data'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'
import { pluginSidebar } from '../../../shared/lib/model'

export const Route = createFileRoute('/$lang/agents/$agent')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const agent = agentByName[params.agent]
    if (!agent) throw notFound()
    const body = await loadBody(`agent--${agent.name}`)
    return { lang: params.lang as Lang, agent, soulHtml: body?.souls || [] }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: `${loaderData?.agent?.name ?? ''} — 96 Toolkit*` },
      { name: 'description', content: loaderData?.agent?.description ?? '' },
    ],
  }),
  component: AgentPage,
})

function AgentPage() {
  const { lang, agent, soulHtml }: any = Route.useLoaderData()
  const s = t(lang)
  const plugin = pluginByName[agent.plugin]
  const htmlBySoul = Object.fromEntries(soulHtml.map((x: any) => [x.name, x.html]))
  const reports = agent.reportsTo === agent.name ? `${agent.reportsTo} ${s.orchestrator}` : agent.reportsTo || s.notDeclared
  const headings = [
    { id: 'role', title: s.agentRole },
    { id: 'contract', title: s.reportsTo },
    { id: 'preloaded', title: s.preloaded },
    ...(agent.souls.length ? [{ id: 'souls', title: s.soul }] : []),
  ]
  return (
    <DocsPage
      lang={lang}
      sidebar={pluginSidebar(plugin)}
      href={`agents/${agent.name}/`}
      crumbs={[
        { title: s.navPlugins, href: 'plugins/' },
        { title: plugin.displayName, href: `plugins/${agent.plugin}/` },
        { title: s.groupAgents },
        { title: agent.name },
      ]}
      type={s.typeReference}
      where={[[s.whereLabelPlugin, agent.plugin], [s.whereLabelSection, s.groupAgents], [s.whereLabelType, s.typeReference]]}
      title={agent.name}
      mono
      updated={agent.updated}
      edit={agent.edit}
      headings={headings}
    >
      <FallbackNote lang={lang} />
      <section className="flex flex-col gap-12">
        <H2 id="role">{s.agentRole}</H2>
        <Typography preset="intro">{agent.description}</Typography>
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="contract">{s.reportsTo}</H2>
        <dl className="grid grid-cols-halves gap-x-16 gap-y-8 font-mono text-14">
          <dt>
            <Typography preset="controlLabel" as="span">{s.reportsTo}</Typography>
          </dt>
          <dd>{reports}</dd>
          <dt>
            <Typography preset="controlLabel" as="span">{s.canSpawn}</Typography>
          </dt>
          <dd>{agent.canSpawn ? s.yes : s.no}</dd>
          <dt>
            <Typography preset="controlLabel" as="span">{s.pair}</Typography>
          </dt>
          <dd>{agent.pair ? <a href={hrefFor(lang, `agents/${agent.pair}/`)}>{agent.pair}</a> : s.noPair}</dd>
        </dl>
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="preloaded">{s.preloaded}</H2>
        <ul className="flex flex-col">
          {agent.preloaded.map((x: any) => (
            <li key={x.name}>
              {x.plugin ? (
                <a className="flex min-h-44 items-center justify-between gap-16 border-b border-border-subtle no-underline" href={hrefFor(lang, `plugins/${x.plugin}/skills/${x.name}/`)}>
                  <Typography preset="entryTitleCompact" as="span">{x.name}</Typography>
                  <Typography preset="controlLabel" as="span">{x.plugin}</Typography>
                </a>
              ) : (
                <Typography preset="entryTitleCompact" as="span">{x.name}</Typography>
              )}
            </li>
          ))}
        </ul>
      </section>
      {agent.souls.length ? (
        <section className="flex flex-col gap-24">
          <H2 id="souls">{s.soul}</H2>
          {agent.souls.map((soul: any) => (
            <div key={soul.name} className="flex flex-col gap-12">
              <Typography preset="entryTitleCompact" as="h3">{soul.name}</Typography>
              <Typography preset="controlLabel" as="p">
                {soul.description} · {s.source} <code>{soul.source}</code>
              </Typography>
              <div className="prose-doc" dangerouslySetInnerHTML={{ __html: htmlBySoul[soul.name] || '' }} />
            </div>
          ))}
        </section>
      ) : null}
    </DocsPage>
  )
}
