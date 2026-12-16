import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Margin } from '../../../components/ui'
import { agents, counts } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/agents/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '03 Agents — 96 Toolkit*' }] }),
  component: AgentsIndex,
})

function AgentsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  return (
    <main className="page">
      <Margin>
        <div>
          <span className="k">{counts.agents}</span> {s.agents.toLowerCase()}
        </div>
        <div>
          <span className="k">{counts.soulSkills}</span> souls
        </div>
        <br />
        <div>03 / 05</div>
      </Margin>
      <section>
        <p className="crumb">03 {s.agents}</p>
        <h1>{s.agents}</h1>
        <p className="note">{s.soulsNote}</p>
        <ol className="index">
          {agents.map((a, i) => (
            <li key={a.name}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <Link
                className="name mono"
                to="/$lang/agents/$agent"
                params={{ lang, agent: a.name }}
              >
                {a.name}
              </Link>
              <span className="desc keep">{a.description}</span>
              <span className="tag">
                {a.pair ? `${s.pair}: ${a.pair}` : s.noPair}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
