import { createFileRoute, notFound } from '@tanstack/react-router'
import { ResourcePage } from '../../../components/docs/ResourcePage'
import { data } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/resources/faq')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').faq} — 96 Toolkit*` }] }),
  component: Page,
})

function Page() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const r = data.resources.faq
  return <ResourcePage lang={lang} slug="faq" title={s.faq} chip={s.typeFaq} html={r.html} updated={r.updated} edit={r.edit} />
}
