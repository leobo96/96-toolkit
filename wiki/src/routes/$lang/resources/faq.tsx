import { createFileRoute, notFound } from '@tanstack/react-router'
import { ResourcePage } from '../../../features/docs/components/ResourcePage'
import { data, loadBody } from '../../../shared/data/data'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'

export const Route = createFileRoute('/$lang/resources/faq')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, html: ((await loadBody('page--faq'))?.html || '') as string }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').faq} — 96 Toolkit*` }] }),
  component: Page,
})

function Page() {
  const { lang, html } = Route.useLoaderData()
  const s = t(lang)
  const r = data.resources.faq
  return <ResourcePage lang={lang} slug="faq" title={s.faq} chip={s.typeFaq} html={html} updated={r.updated} edit={r.edit} />
}
