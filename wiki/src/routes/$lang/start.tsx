import { createFileRoute, notFound } from '@tanstack/react-router'
import { Margin } from '../../components/ui'
import { data } from '../../lib/data'
import { isLang, t, type Lang } from '../../lib/i18n'

export const Route = createFileRoute('/$lang/start')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '05 Start — 96 Toolkit*' }] }),
  component: StartPage,
})

function StartPage() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  return (
    <main className="page">
      <Margin>
        <div>
          marketplace <span className="k">96-toolkit</span>
        </div>
        <div>
          prerequisite <span className="k">superpowers</span>
        </div>
        <br />
        <div>05 / 05</div>
      </Margin>
      <section>
        <p className="crumb">05 {s.start}</p>
        <h1>{s.startTitle}</h1>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: data.start[lang] }}
        />
      </section>
    </main>
  )
}
