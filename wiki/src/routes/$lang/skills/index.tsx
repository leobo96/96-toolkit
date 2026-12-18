import { createFileRoute, notFound } from '@tanstack/react-router'
import { SkillsListWidget } from '../../widgets/skills/SkillsListWidget'
import { data } from '../../shared/data/data'
import { isLang, type Lang } from '../../shared/lib/i18n'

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
