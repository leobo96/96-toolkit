import { createFileRoute, notFound } from '@tanstack/react-router'
import { TroubleshootingWidget } from '../../modules/resources/widgets/TroubleshootingWidget'
import { data, loadBody } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/resources/troubleshooting')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, html: ((await loadBody('page--troubleshooting'))?.html || '') as string }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').troubleshooting} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, html } = Route.useLoaderData()
    const s = t(lang)
    const r = data.resources.troubleshooting
    return <TroubleshootingWidget lang={lang} html={html} r={r} />
  },
})
