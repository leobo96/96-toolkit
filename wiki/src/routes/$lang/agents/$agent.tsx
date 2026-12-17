import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { FallbackNote, Margin } from '../../../components/ui'
import { agentByName, loadBody } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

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
  const htmlBySoul = Object.fromEntries(soulHtml.map((x: any) => [x.name, x.html]))
  return (
    <main className="page">
      <Margin>
        <div>
          plugin{' '}
          <span className="k">
            <Link to="/$lang/plugins/$plugin" params={{ lang, plugin: agent.plugin }}>
              {agent.plugin}@96-toolkit
            </Link>
          </span>
        </div>
        {agent.reportsTo ? (
          <div>
            {s.reportsTo} <span className="k">{agent.reportsTo}</span>
          </div>
        ) : null}
        <div>
          {s.canSpawn} <span className="k">{agent.canSpawn ? s.yes : s.no}</span>
        </div>
        <div>
          {s.pair}{' '}
          <span className="k">
            {agent.pair ? (
              <Link to="/$lang/agents/$agent" params={{ lang, agent: agent.pair }}>
                {agent.pair}
              </Link>
            ) : (
              '—'
            )}
          </span>
        </div>
        <br />
        <div>{s.source}</div>
        <div>
          <span className="k">{agent.source}</span>
        </div>
      </Margin>
      <section>
        <p className="crumb">03 {s.agents} / {agent.name}</p>
        <h1 className="mono">{agent.name}</h1>
        <FallbackNote lang={lang} />
        <p className="lede">{agent.description}</p>
        <h2>{s.preloaded}</h2>
        <ol className="index">
          {agent.preloaded.map((x: any, i: number) => (
            <li key={x.name}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              {x.plugin ? (
                <Link
                  className="name mono"
                  to="/$lang/plugins/$plugin/skills/$skill"
                  params={{ lang, plugin: x.plugin, skill: x.name }}
                >
                  {x.name}
                </Link>
              ) : (
                <span className="name mono">{x.name}</span>
              )}
              <span className="tag">{x.plugin || agent.plugin}</span>
            </li>
          ))}
        </ol>
        {agent.souls.map((soul: any) => (
          <div key={soul.name}>
            <h2>
              {s.soul} — {soul.name}
            </h2>
            <p className="note">
              {soul.description} · {s.source} <code>{soul.source}</code>
            </p>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: htmlBySoul[soul.name] || '' }}
            />
          </div>
        ))}
      </section>
    </main>
  )
}
