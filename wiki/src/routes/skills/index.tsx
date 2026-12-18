import { createFileRoute, notFound } from '@tanstack/react-router'
import { SkillsListWidget } from '../../modules/skills/widgets/SkillsListWidget'
import { data } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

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
