import { createFileRoute, notFound } from '@tanstack/react-router'
import { AgentsListWidget } from '../../modules/agents/widgets/AgentsListWidget'
import { agents } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/agents/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Agents — 96 Toolkit*' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <AgentsListWidget lang={lang} agents={agents} />
  },
})
