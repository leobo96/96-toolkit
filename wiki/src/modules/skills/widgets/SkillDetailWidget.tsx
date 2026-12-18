import { DocsPage, H2 } from '../../docs/widgets/DocsPage'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { pluginSidebar, installCommand } from '../../_shared/lib/model'

export function SkillDetailWidget({ lang, skill, html, plugin, s }: { lang: Lang; skill: any; html: string; plugin: any; s: ReturnType<typeof t> }) {
  const isGuide = skill.type === 'how-to'
  const siblings = plugin.sections[skill.section === 'guides' ? 'guides' : 'reference'].slice().sort()
  const at = siblings.indexOf(skill.name)
  const related = siblings.length > 1 ? [1, 2, 3].map((n: number) => siblings[(at + n) % siblings.length]).filter((n: string, i: number, a: string[]) => n !== skill.name && a.indexOf(n) === i).slice(0, 3) : []
  const usedBy = ([] as any[]).filter((a: any) => a.preloaded.some((x: any) => x.name === skill.name))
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
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <section className="flex flex-col gap-12">
        <H2 id="when-to-use">{s.whenToUse}</H2>
        <Typography preset="intro">{skill.description}</Typography>
        {skill.intents.length ? (
          <Typography preset="controlLabel" as="p">
            {s.intents}: {skill.intents.slice(0, 6).join(' · ')}
          </Typography>
        ) : null}
      </section>
      {isGuide ? (
        <section className="flex flex-col gap-12">
          <H2 id="how-to-invoke">{s.howToInvoke}</H2>
          {plugin.ownerOnly ? null : <InstallCommand command={installCommand(skill.plugin)} />}
          <p>
            <code className="font-mono text-14">{skill.plugin}:{skill.name}</code>{' '}
            <Typography preset="controlLabel" as="span">
              ({skill.invocable === 'user' ? s.byUser : s.byAgent})
            </Typography>
          </p>
          {skill.argumentHint ? (
            <Typography preset="controlLabel" as="p">
              {s.argument}: {skill.argumentHint}
            </Typography>
          ) : null}
        </section>
      ) : (
        <section className="flex flex-col gap-12">
          <H2 id="identifier">{s.identifier}</H2>
          <p><code className="font-mono text-14">{skill.plugin}:{skill.name}</code></p>
          {skill.argumentHint ? (
            <Typography preset="controlLabel" as="p">
              {s.argument}: {skill.argumentHint}
            </Typography>
          ) : null}
          <p>
            <a href={`/${lang}/plugins/${skill.plugin}/get-started/`}>
              {s.seeGetStarted}
            </a>
          </p>
        </section>
      )}
      <section className="flex flex-col gap-12">
        <H2 id="inputs">{s.inputsTitle}</H2>
        <ul className="flex flex-col gap-8">
          {skill.inputs.map((i: any) => (
            <li key={i.name} className="flex flex-col">
              <Typography preset="entryTitleCompact" as="span">{i.name}</Typography>
              {i.description ? <Typography preset="intro" as="span">{i.description}</Typography> : null}
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="outputs">{s.outputsTitle}</H2>
        <ul className="flex flex-col gap-8">
          {skill.outputs.map((o: any) => (
            <li key={o.name} className="flex flex-col">
              <Typography preset="entryTitleCompact" as="span">{o.name}</Typography>
              {o.description ? <Typography preset="intro" as="span">{o.description}</Typography> : null}
            </li>
          ))}
        </ul>
      </section>
      {related.length ? (
        <section className="flex flex-col gap-12">
          <H2 id="related">{s.relatedTitle}</H2>
          <ul className="flex flex-col">
            {related.map((n: string) => (
              <li key={n}>
                <a className="flex min-h-44 flex-col justify-center border-b border-border-subtle no-underline" href={`/${lang}/plugins/${skill.plugin}/skills/${n}/`}>
                  <Typography preset="entryTitleCompact" as="span">{n}</Typography>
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
                <a className="inline-flex min-h-44 items-center justify-between gap-16 border-b border-border-subtle no-underline" href={`/${lang}/agents/${a.name}/`}>
                  <Typography preset="entryTitleCompact" as="span">{a.name}</Typography>
                  <Typography preset="controlLabel" as="span">{a.plugin}</Typography>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Typography preset="intro">{s.noAgentPreloads}</Typography>
        )}
      </section>
      <section className="flex flex-col gap-12">
        <H2 id="details">{s.detailsTitle}</H2>
        <div className="prose-doc" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </DocsPage>
  )
}
