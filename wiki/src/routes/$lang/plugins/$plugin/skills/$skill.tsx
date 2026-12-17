import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage, H2 } from '../../../../../components/docs/DocsPage'
import { hrefFor } from '../../../../../components/docs/Sidebar'
import { FallbackNote, Install } from '../../../../../components/ui'
import { agents, loadBody, pluginByName, skillByName } from '../../../../../lib/data'
import { isLang, t, type Lang } from '../../../../../lib/i18n'
import { installCommand, pluginSidebar } from '../../../../../lib/model'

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

function IoList({ items, empty, typeLabel }: { items: any[]; empty: string; typeLabel: string }) {
  if (!items.length) return <p className="text-text-secondary">{empty}</p>
  return (
    <ul className="flex flex-col gap-8">
      {items.map((i) => (
        <li key={i.name} className="flex flex-col">
          <span className="font-mono text-14 break-words">{i.name}</span>
          {i.description ? <span className="text-text-secondary">{i.description}</span> : null}
          {i.type && i.type !== 'string' ? <span className="font-mono text-13 text-text-secondary">{typeLabel}: {i.type}</span> : null}
        </li>
      ))}
    </ul>
  )
}

function SkillPage() {
  const { lang, skill, html }: any = Route.useLoaderData()
  const s = t(lang)
  const plugin = pluginByName[skill.plugin]
  const isGuide = skill.type === 'how-to'
  const siblings: string[] = plugin.sections[skill.section === 'guides' ? 'guides' : 'reference'].slice().sort()
  const at = siblings.indexOf(skill.name)
  const related = siblings.length > 1 ? [1, 2, 3].map((n) => siblings[(at + n) % siblings.length]).filter((n, i, a) => n !== skill.name && a.indexOf(n) === i).slice(0, 3) : []
  const usedBy = agents.filter((a: any) => a.preloaded.some((x: any) => x.name === skill.name))
  const headings = [
    { id: 'when-to-use', title: s.whenToUse },
    { id: isGuide ? 'how-to-invoke' : 'identifier', title: isGuide ? s.howToInvoke : s.identifier },
    { id: 'inputs', title: s.inputsTitle },
    { id: 'outputs', title: s.outputsTitle },
    ...(related.length ? [{ id: 'related', title: s.relatedTitle }] : []),
    { id: 'used-by', title: s.usedBy },
    { id: 'details', title: s.detailsTitle },
  ]
  const sectionLabel = skill.section === 'guides' ? s.groupGuides : s.groupReference
  return (
    <DocsPage
      lang={lang}
      sidebar={pluginSidebar(plugin)}
      href={`plugins/${skill.plugin}/skills/${skill.name}/`}
      crumbs={[
        { title: s.navPlugins, href: 'plugins/' },
        { title: plugin.displayName, href: `plugins/${skill.plugin}/` },
        { title: sectionLabel },
        { title: skill.name },
      ]}
      type={isGuide ? s.typeHowTo : s.typeReference}
      guide={isGuide}
      where={[[s.whereLabelPlugin, skill.plugin], [s.whereLabelSection, sectionLabel], [s.whereLabelType, isGuide ? s.typeHowTo : s.typeReference]]}
      title={skill.name}
      mono
      updated={skill.updated}
      edit={skill.edit}
      headings={headings}
    >
      <FallbackNote lang={lang} />
      <section className="flex flex-col gap-12">
        <H2 id="when-to-use">{s.whenToUse}</H2>
        <p className="text-intro">{skill.description}</p>
        {skill.intents.length ? (
          <p className="font-mono text-13 text-text-secondary">{s.intents}: {skill.intents.slice(0, 6).join(' · ')}</p>
        ) : null}
      </section>
      {isGuide ? (
        <section className="flex flex-col gap-12">
          <H2 id="how-to-invoke">{s.howToInvoke}</H2>
          {plugin.ownerOnly ? null : <Install lang={lang} command={installCommand(skill.plugin)} />}
          <p>
            <code className="font-mono text-14">{skill.plugin}:{skill.name}</code>{' '}
            <span className="text-text-secondary">({skill.invocable === 'user' ? s.byUser : s.byAgent})</span>
          </p>
          {skill.argumentHint ? (
            <p className="font-mono text-13 text-text-secondary">{s.argument}: {skill.argumentHint}</p>
          ) : null}
        </section>
      ) : (
        <section className="flex flex-col gap-12">
          <H2 id="identifier">{s.identifier}</H2>
          <p><code className="font-mono text-14">{skill.plugin}:{skill.name}</code></p>
          {skill.argumentHint ? (
            <p className="font-mono text-13 text-text-secondary">{s.argument}: {skill.argumentHint}</p>
          ) : null}
          <p>
            <a href={hrefFor(lang, plugin.sections.startHere ? `plugins/${skill.plugin}/get-started/` : `plugins/${skill.plugin}/`)}>
              {s.seeGetStarted}
            </a>
          </p>
        </section>
      )}
      <section className="flex flex-col gap-12">
        <H2 id="inputs">{s.inputsTitle}</H2>
        <IoList items={skill.inputs} empty={s.notDeclared} typeLabel="type" />
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="outputs">{s.outputsTitle}</H2>
        <IoList items={skill.outputs} empty={s.notDeclared} typeLabel="type" />
      </section>
      {related.length ? (
        <section className="flex flex-col gap-12">
          <H2 id="related">{s.relatedTitle}</H2>
          <ul className="flex flex-col">
            {related.map((n) => (
              <li key={n}>
                <a className="flex min-h-44 flex-col justify-center border-b border-border-subtle no-underline" href={hrefFor(lang, `plugins/${skill.plugin}/skills/${n}/`)}>
                  <span className="font-mono text-14">{n}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="flex flex-col gap-12">
        <H2 id="used-by">{s.usedBy}</H2>
        {usedBy.length ? (
          <ul className="flex flex-wrap gap-x-16">
            {usedBy.map((a: any) => (
              <li key={a.name}>
                <a className="inline-flex min-h-44 items-center font-mono text-14" href={hrefFor(lang, `agents/${a.name}/`)}>{a.name}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-text-secondary">{s.noAgentPreloads}</p>
        )}
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="details">{s.detailsTitle}</H2>
        <div className="prose-doc" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </DocsPage>
  )
}
