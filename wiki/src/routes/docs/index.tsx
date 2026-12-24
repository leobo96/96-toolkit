import { createFileRoute, notFound } from '@tanstack/react-router'
import { ConceptsListWidget } from '../../modules/concepts/widgets/ConceptsListWidget'
import { concepts } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/concepts/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Concepts — 96 Toolkit*' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <ConceptsListWidget lang={lang} concepts={concepts} />
  },
})
