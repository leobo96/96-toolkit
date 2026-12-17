import { createFileRoute, notFound } from '@tanstack/react-router'
import { ResourcePage } from '../../../components/docs/ResourcePage'
import { data } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/resources/troubleshooting')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').troubleshooting} — 96 Toolkit*` }] }),
  component: Page,
})

function Page() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const r = data.resources.troubleshooting
  return <ResourcePage lang={lang} slug="troubleshooting" title={s.troubleshooting} chip={s.typeTroubleshooting} html={r.html} updated={r.updated} edit={r.edit} />
}
