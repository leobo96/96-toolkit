import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { DataList } from '@leobo96/design-system/src/components/DataList'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { agents, basePath, data, skills } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { shortName } from '../../_shared/lib/model'
import { Block } from '../../_shared/ui/Heading'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { Prose } from '../../_shared/ui/Prose'
import { skillCard } from './SkillCard'

/** Up to three neighbours of the same type in the same plugin. */
function relatedTo(skill: any) {
  const same = skills.filter((x) => x.plugin === skill.plugin && x.kind === skill.kind)
  const at = same.findIndex((x) => x.name === skill.name)
  return [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 3)
}

export function SkillDetailWidget({ lang, skill, html, plugin }: { lang: Lang; skill: any; html: string; plugin: any }) {
  const s = t(lang)
  const related = relatedTo(skill)
  const usedBy = agents.filter((a) => a.preloaded.some((x: any) => x.name === skill.name))
  // An input that only repeats the argument line says nothing new.
  const inputs = skill.inputs.filter((i: any) => i.description || i.name !== skill.argumentHint)
  const headings = [
    { id: 'when-to-use', title: s.whenToUse },
    { id: 'identifier', title: s.identifier },
    ...(inputs.length ? [{ id: 'inputs', title: s.inputsTitle }] : []),
    ...(skill.outputs.length ? [{ id: 'outputs', title: s.outputsTitle }] : []),
    ...(html ? [{ id: 'steps', title: s.stepsTitle }] : []),
    ...(related.length ? [{ id: 'related', title: s.relatedTitle }] : []),
    { id: 'used-by', title: s.usedBy },
  ]
  const fields = (list: any[]) => <DataList items={list.map((i) => ({ label: i.name, value: i.description ?? '' }))} />

  return (
    <DocsPage
      lang={lang}
      row={`docs/plugins/${plugin.name}/`}
      section={s.navPlugins}
      crumbs={[{ title: s.navPlugins, href: 'docs/plugins/' }, { title: shortName(plugin), href: `docs/plugins/${plugin.name}/` }]}
      title={skill.name}
      mono
      edit={skill.edit}
      headings={headings}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <Block id="when-to-use" title={s.whenToUse}>
        <Typography preset="body">{skill.description}</Typography>
        {skill.intents.length ? (
          <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
            {s.intents}: {skill.intents.slice(0, 6).join(' · ')}
          </Typography>
        ) : null}
      </Block>
      <Block id="identifier" title={s.identifier}>
        <p><code className="font-mono text-regular wrap-anywhere">{skill.plugin}:{skill.name}</code></p>
        {skill.command ? (
          <p>{s.command}: <code className="font-mono text-regular wrap-anywhere">/admin:{skill.command}</code></p>
        ) : null}
        {skill.argumentHint ? (
          <p>{s.argument}: <code className="font-mono text-regular wrap-anywhere">{skill.argumentHint}</code></p>
        ) : null}
      </Block>
      {inputs.length ? <Block id="inputs" title={s.inputsTitle}>{fields(inputs)}</Block> : null}
      {skill.outputs.length ? <Block id="outputs" title={s.outputsTitle}>{fields(skill.outputs)}</Block> : null}
      {html ? (
        <Block id="steps" title={s.stepsTitle}>
          <Prose html={html} copy={s.copy} copied={s.copied} failed={s.copyFailed} />
        </Block>
      ) : null}
      {related.length ? (
        <Block id="related" title={s.relatedTitle}>
          <CardGrid columns={2}>{related.map((x) => skillCard(lang, x, { startHere: false }))}</CardGrid>
        </Block>
      ) : null}
      <Block id="used-by" title={s.usedBy}>
        {usedBy.length ? (
          <CardGrid columns={2}>
            {usedBy.map((a) => (
              <Card
                key={a.name}
                title={a.name}
                titleStyle="mono"
                href={`${basePath()}/${lang}/docs/agents/${a.name}/`}
                icon={<ContentIcon icon={data.icons.agents[a.name]} />}
                meta={a.plugin}
              />
            ))}
          </CardGrid>
        ) : (
          <Typography preset="body">{s.noAgentPreloads}</Typography>
        )}
      </Block>
    </DocsPage>
  )
}
