import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { FallbackNote, Margin } from '../../../../../components/ui'
import { loadBody, pluginByName, skillByName } from '../../../../../lib/data'
import { isLang, t, type Lang } from '../../../../../lib/i18n'

export const Route = createFileRoute('/$lang/plugins/$plugin/skills/$skill')({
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
  component: SkillPage,
})

function SkillPage() {
  const { lang, skill, html }: any = Route.useLoaderData()
  const s = t(lang)
  const plugin = pluginByName[skill.plugin]
  return (
    <main className="page">
      <Margin>
        <div>
          plugin{' '}
          <span className="k">
            <Link to="/$lang/plugins/$plugin" params={{ lang, plugin: skill.plugin }}>
              {skill.plugin}@96-toolkit
            </Link>
          </span>
        </div>
        <div>
          {s.invocable}{' '}
          <span className="k">{skill.invocable === 'user' ? s.byUser : s.byAgent}</span>
        </div>
        {skill.argumentHint ? (
          <div>
            {s.argument} <span className="k">{skill.argumentHint}</span>
          </div>
        ) : null}
        <br />
        <div>{s.briefIn}</div>
        <div>
          <span className="k">{skill.inputs.length ? skill.inputs.map((i) => i.name).join(' · ') : '—'}</span>
        </div>
        <div>{s.reportOut}</div>
        <div>
          <span className="k">{skill.outputs.length ? skill.outputs.map((o) => o.name).join(' · ') : '—'}</span>
        </div>
        <br />
        <div>{s.source}</div>
        <div>
          <span className="k">{skill.source}</span>
        </div>
      </Margin>
      <section>
        <p className="crumb">
          01 {s.plugins} / {plugin?.n} {skill.plugin} / {s.skills.toLowerCase()}
        </p>
        <h1 className="mono">{skill.name}</h1>
        <FallbackNote lang={lang} />
        <p className="lede">{skill.description}</p>
        {skill.intents.length ? (
          <p className="note">
            {s.intents}: {skill.intents.slice(0, 6).join(' · ')}
          </p>
        ) : null}
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </main>
  )
}
