import { createFileRoute, notFound } from '@tanstack/react-router'
import { GetStartedWidget } from '../../../widgets/plugins/GetStartedWidget'
import { pluginByName, skillByName } from '../../../shared/data/data'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'

export const Route = createFileRoute('/$lang/plugins/$plugin/get-started')({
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
