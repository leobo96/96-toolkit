import { createFileRoute, notFound } from '@tanstack/react-router'
import { AgentDetailWidget } from '../../modules/agents/widgets/AgentDetailWidget'
import { agentByName, loadBody, pluginByName } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/agents/$agent')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const agent = agentByName[params.agent]
    if (!agent) throw notFound()
    const body = await loadBody(`agent--${agent.name}`)
    return { lang: params.lang as Lang, agent, soulHtml: body?.souls || [] }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: `${loaderData?.agent?.name ?? ''} — 96 Toolkit*` },
      { name: 'description', content: loaderData?.agent?.description ?? '' },
    ],
  }),
  component: () => {
    const { lang, agent, soulHtml }: any = Route.useLoaderData()
    const plugin = pluginByName[agent.plugin]
    const s = t(lang)
    return <AgentDetailWidget lang={lang} agent={agent} soulHtml={soulHtml} plugin={plugin} s={s} />
  },
})
