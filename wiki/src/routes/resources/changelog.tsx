import { createFileRoute, notFound } from '@tanstack/react-router'
import { ChangelogWidget } from '../../modules/resources/widgets/ChangelogWidget'
import { loadBody } from '../../modules/_shared/data/data'
import { slugify } from '../../modules/_shared/lib/headings'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/resources/changelog')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const body = await loadBody('page--changelog')
    const entries = body?.entries || []
    if (!Array.isArray(entries) || !entries.every((e: any) => typeof e.title === 'string' && typeof e.html === 'string')) {
      throw new Error('page--changelog body has unexpected shape')
    }
    return { lang: params.lang as Lang, changelog: entries }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').changelog} — 96 Toolkit*` }] }),
  component: () => {
    const { lang, changelog } = Route.useLoaderData()
    const s = t(lang)
    return <ChangelogWidget lang={lang} changelog={changelog} s={s} />
  },
})
