import { createFileRoute, notFound } from '@tanstack/react-router'
import { ConceptsListWidget } from '../widgets/ConceptsListWidget'
import { concepts } from '../../modules/shared/data/data'
import { isLang, type Lang } from '../../modules/shared/lib/i18n'

export const Route = createFileRoute('/$lang/concepts/')({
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
