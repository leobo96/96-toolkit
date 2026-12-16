import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Margin } from '../../../components/ui'
import { concepts, counts } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/concepts/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '04 Concepts — 96 Toolkit*' }] }),
  component: ConceptsIndex,
})

function ConceptsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  return (
    <main className="page">
      <Margin>
        <div>
          <span className="k">{counts.concepts}</span> {s.concepts.toLowerCase()}
        </div>
        <br />
        <div>04 / 05</div>
      </Margin>
      <section>
        <p className="crumb">04 {s.concepts}</p>
        <h1>{s.concepts}</h1>
        <p className="lede">{s.conceptsLede}</p>
        <ol className="index">
          {concepts.map((c) => (
            <li key={c.slug}>
              <span className="n">{c.n}</span>
              <Link
                className="name"
                to="/$lang/concepts/$concept"
                params={{ lang, concept: c.slug }}
              >
                {c.title}
              </Link>
              <span className="desc keep">{c.lede}</span>
              <span className="id">{c.slug}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
