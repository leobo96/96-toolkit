import { createFileRoute, notFound } from '@tanstack/react-router'
import { AgentDetailWidget } from '../../modules/agents/widgets/AgentDetailWidget'
import { agentByName } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/agents/$agent')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const agent = agentByName[params.agent]
    if (!agent) throw notFound()
    return { lang: params.lang as Lang, agent }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: `${loaderData?.agent?.name ?? ''} — 96 Toolkit*` },
      { name: 'description', content: loaderData?.agent?.description ?? '' },
    ],
  }),
  component: () => {
    const { lang, agent }: any = Route.useLoaderData()
    return <AgentDetailWidget lang={lang} agent={agent} />
  },
})
