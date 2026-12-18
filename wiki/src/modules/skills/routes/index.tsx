import { createFileRoute, notFound } from '@tanstack/react-router'
import { SkillsListWidget } from '../widgets/SkillsListWidget'
import { data } from '../../_shared/data/data'
import { isLang, type Lang } from '../../_shared/lib/i18n'

export const Route = createFileRoute('/$lang/skills/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Skills — 96 Toolkit*' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <SkillsListWidget lang={lang} data={data} plugins={data.plugins} />
  },
})
