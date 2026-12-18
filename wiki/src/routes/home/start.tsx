import { createFileRoute, notFound } from '@tanstack/react-router'
import { StartWidget } from '../../modules/home/widgets/StartWidget'
import { loadBody } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/start')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, html: ((await loadBody('page--start'))?.[params.lang] || '') as string }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${loaderData?.lang === 'it' ? 'Inizia' : 'Start'} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, html } = Route.useLoaderData()
    const s = t(lang)
    return <StartWidget lang={lang} html={html} s={s} />
  },
})
