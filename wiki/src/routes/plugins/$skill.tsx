import { createFileRoute, notFound } from '@tanstack/react-router'
import { SkillDetailWidget } from '../../modules/skills/widgets/SkillDetailWidget'
import { agents, loadBody, pluginByName, skillByName } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/plugins/$plugin/skills/$skill')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const skill = skillByName[params.skill]
    if (!skill || skill.plugin !== params.plugin) throw notFound()
    const body = await loadBody(`skill--${skill.plugin}--${skill.name}`)
    return { lang: params.lang as Lang, skill, html: body?.html || '' }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: `${loaderData?.skill?.name ?? ''} — 96 Toolkit*` },
      { name: 'description', content: loaderData?.skill?.description ?? '' },
    ],
  }),
  component: () => {
    const { lang, skill, html }: any = Route.useLoaderData()
    const plugin = pluginByName[skill.plugin]
    const s = t(lang)
    return <SkillDetailWidget lang={lang} skill={skill} html={html} plugin={plugin} s={s} />
  },
})
