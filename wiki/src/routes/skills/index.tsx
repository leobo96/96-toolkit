import { createFileRoute, notFound } from '@tanstack/react-router'
import { SkillsListWidget } from '../../modules/skills/widgets/SkillsListWidget'
import { data } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/skills/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Skills — 96 Toolkit*' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    // Data concern: build the searchable skill list in the container; the
    // widget only owns search UI state and rendering.
    const entries = data.skills.map((sk: any) => ({
      ...sk,
      title: sk.name,
      text: `${sk.description} ${sk.intents.join(' ')}`,
    }))
    return <SkillsListWidget lang={lang} entries={entries} counts={data.counts} />
  },
})
