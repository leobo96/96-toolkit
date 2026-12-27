import { createFileRoute, notFound } from '@tanstack/react-router'
import { ConceptDetailWidget } from '../../modules/concepts/widgets/ConceptDetailWidget'
import { conceptBySlug } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/concepts/$concept')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const concept = conceptBySlug[params.concept]
    if (!concept) throw notFound()
    return { lang: params.lang as Lang, concept }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${loaderData?.concept?.title ?? ''} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, concept } = Route.useLoaderData()
    return <ConceptDetailWidget lang={lang} concept={concept} />
  },
})
