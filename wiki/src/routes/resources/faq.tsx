import { createFileRoute, notFound } from '@tanstack/react-router'
import { FaqWidget } from '../../modules/resources/widgets/FaqWidget'
import { data, loadBody } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/resources/faq')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const body = await loadBody('page--faq')
    const html = body?.html || ''
    if (typeof html !== 'string') throw new Error('page--faq body has unexpected shape')
    return { lang: params.lang as Lang, html }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').faq} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, html } = Route.useLoaderData()
    const s = t(lang)
    const r = data.resources.faq
    return <FaqWidget lang={lang} html={html} r={r} />
  },
})
