import { createFileRoute, notFound } from '@tanstack/react-router'
import { ResourcePage } from '../../../components/docs/ResourcePage'
import { data, loadBody } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/resources/troubleshooting')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, html: ((await loadBody('page--troubleshooting'))?.html || '') as string }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').troubleshooting} — 96 Toolkit*` }] }),
  component: Page,
})

function Page() {
  const { lang, html } = Route.useLoaderData()
  const s = t(lang)
  const r = data.resources.troubleshooting
  return <ResourcePage lang={lang} slug="troubleshooting" title={s.troubleshooting} chip={s.typeTroubleshooting} html={html} updated={r.updated} edit={r.edit} />
}
