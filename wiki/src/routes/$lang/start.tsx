import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../components/docs/DocsPage'
import { data } from '../../lib/data'
import { headingsOf } from '../../lib/headings'
import { isLang, t, type Lang } from '../../lib/i18n'
import { toolkitSidebar } from '../../lib/model'

export const Route = createFileRoute('/$lang/start')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${loaderData?.lang === 'it' ? 'Inizia' : 'Start'} — 96 Toolkit*` }] }),
  component: StartPage,
})

function StartPage() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const html: string = data.start[lang]
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="start/"
      crumbs={[{ title: s.groupToolkit }, { title: s.startTitle }]}
      type={s.typeGetStarted}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeGetStarted]]}
      title={s.startTitle}
      edit="wiki/content/en/start.md"
      headings={headingsOf(html)}
    >
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: html }} />
    </DocsPage>
  )
}
