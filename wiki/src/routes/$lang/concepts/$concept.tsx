import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { FallbackNote, Margin } from '../../../components/ui'
import { conceptBySlug, concepts } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/concepts/$concept')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const concept = conceptBySlug[params.concept]
    if (!concept) throw notFound()
    return { lang: params.lang as Lang, concept }
  },
  head: ({ loaderData }: any) => ({
    meta: [{ title: `${loaderData?.concept?.title ?? ''} — 96 Toolkit*` }],
  }),
  component: ConceptPage,
})

function ConceptPage() {
  const { lang, concept }: any = Route.useLoaderData()
  const s = t(lang)
  return (
    <main className="page">
      <Margin>
        <div>
          {s.index}{' '}
          <span className="k">
            {concept.n} / {String(concepts.length).padStart(2, '0')}
          </span>
        </div>
        <div>
          slug <span className="k">{concept.slug}</span>
        </div>
        <br />
        <div>
          <Link to="/$lang/concepts" params={{ lang }}>
            ← 04 {s.concepts}
          </Link>
        </div>
      </Margin>
      <section>
        <p className="crumb">
          04 {s.concepts} / {concept.n}
        </p>
        <h1>{concept.title}</h1>
        <FallbackNote lang={lang} />
        <div className="prose" dangerouslySetInnerHTML={{ __html: concept.html }} />
      </section>
    </main>
  )
}
