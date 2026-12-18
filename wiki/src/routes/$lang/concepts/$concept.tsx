import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../features/docs/components/DocsPage'
import { FallbackNote } from '../../../shared/ui/ui'
import { conceptBySlug, pluginByName } from '../../../shared/data/data'
import { headingsOf } from '../../../shared/lib/headings'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'
import { toolkitSidebar } from '../../../shared/lib/model'

export const Route = createFileRoute('/$lang/concepts/$concept')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const concept = conceptBySlug[params.concept]
    if (!concept) throw notFound()
    return { lang: params.lang as Lang, concept }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${loaderData?.concept?.title ?? ''} — 96 Toolkit*` }] }),
  component: ConceptPage,
})

function ConceptPage() {
  const { lang, concept }: any = Route.useLoaderData()
  const s = t(lang)
  const plugin = concept.plugin ? pluginByName[concept.plugin] : null
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href={`concepts/${concept.slug}/`}
      crumbs={[{ title: s.navConcepts, href: 'concepts/' }, { title: concept.title }]}
      type={s.typeConcept}
      where={[[s.whereLabelSection, s.navConcepts], ...(plugin ? ([[s.conceptPlugin, plugin.name]] as Array<[string, string]>) : []), [s.whereLabelType, s.typeConcept]]}
      title={concept.title}
      updated={concept.updated}
      edit={concept.edit}
      headings={headingsOf(concept.html)}
    >
      <FallbackNote lang={lang} />
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: concept.html }} />
    </DocsPage>
  )
}
