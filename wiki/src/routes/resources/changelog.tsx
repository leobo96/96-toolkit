import { createFileRoute, notFound } from '@tanstack/react-router'
import { ChangelogWidget } from '../../modules/resources/widgets/ChangelogWidget'
import { loadBody } from '../../modules/_shared/data/data'
import { slugify } from '../../modules/_shared/lib/headings'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/resources/changelog')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, changelog: ((await loadBody('page--changelog'))?.entries || []) as Array<{ title: string; html: string }> }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').changelog} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, changelog } = Route.useLoaderData()
    const s = t(lang)
    return <ChangelogWidget lang={lang} changelog={changelog} s={s} />
  },
})
