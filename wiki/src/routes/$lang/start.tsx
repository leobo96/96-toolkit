import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../features/docs/components/DocsPage'
import { loadBody } from '../../shared/data/data'
import { headingsOf } from '../../shared/lib/headings'
import { isLang, t, type Lang } from '../../shared/lib/i18n'
import { toolkitSidebar } from '../../shared/lib/model'

export const Route = createFileRoute('/$lang/start')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, html: ((await loadBody('page--start'))?.[params.lang] || '') as string }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${loaderData?.lang === 'it' ? 'Inizia' : 'Start'} — 96 Toolkit*` }] }),
  component: StartPage,
})

function StartPage() {
  const { lang, html } = Route.useLoaderData()
  const s = t(lang)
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
