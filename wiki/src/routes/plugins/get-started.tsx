import { createFileRoute, notFound } from '@tanstack/react-router'
import { GetStartedWidget } from '../../modules/plugins/widgets/GetStartedWidget'
import { pluginByName, skillByName } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/plugins/$plugin/get-started')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const plugin = pluginByName[params.plugin]
    if (!plugin || !plugin.sections.startHere) throw notFound()
    return { lang: params.lang as Lang, plugin, skill: skillByName[plugin.sections.startHere] }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `Get started: ${loaderData?.plugin?.displayName ?? ''} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, plugin: p, skill }: any = Route.useLoaderData()
    const s = t(lang)
    return <GetStartedWidget lang={lang} p={p} skill={skill} s={s} />
  },
})
