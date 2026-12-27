import type { ReactNode } from 'react'
import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data, skillByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { installCommand, shortName } from '../../_shared/lib/model'
import { Block } from '../../_shared/ui/Heading'
import { skillCard } from '../../skills/widgets/SkillCard'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { counted } from '../pluginMeta'

export function PluginDetailWidget({ lang, p }: { lang: Lang; p: any }) {
  const s = t(lang)
  const sec = p.sections
  // [id, title, card per piece]
  const lists = [
    ['use-cases', s.useCases, [...sec.guides].sort().map((n: string) => skillCard(lang, skillByName[n]))],
    ['reference', s.groupReference, [...sec.reference].sort().map((n: string) => skillCard(lang, skillByName[n]))],
    ['plugin-concepts', s.groupConcepts, sec.concepts.map((slug: string) => (
      <Card key={slug} title={data.concepts.find((c: any) => c.slug === slug)!.title} href={`${basePath()}/${lang}/docs/concepts/${slug}/`} icon={<ContentIcon icon={data.icons.concepts[slug]} />} />
    ))],
    ['plugin-agents', s.groupAgents, sec.agents.map((n: string) => (
      <Card key={n} title={n} titleStyle="mono" href={`${basePath()}/${lang}/docs/agents/${n}/`} icon={<ContentIcon icon={data.icons.agents[n]} />} />
    ))],
  ].filter(([, , cards]) => (cards as unknown[]).length) as Array<[string, string, ReactNode[]]>
  const commands = p.name === 'admin' ? data.commands.length : 0
  // [icon, title, href, count line]
  const contents: Array<[string, string, string, string?]> = []
  const add = (icon: string, title: string, href: string, meta?: string) => contents.push([icon, title, href, meta])
  const icons = data.icons.contents
  if (sec.startHere) add(icons['get-started'], s.groupGetStarted, `docs/plugins/${p.name}/get-started/`)
  if (commands) add(icons.commands, s.allCommands, 'docs/commands/', counted(commands, s.commandCountOne, s.metaCommands))
  // A count card jumps to the list of those pieces further down this page.
  if (sec.guides.length) add(icons.guides, s.useCases, '#use-cases', counted(sec.guides.length, s.kindUseCase, s.useCasesCount))
  if (sec.concepts.length) add(icons.concepts, s.groupConcepts, '#plugin-concepts', counted(sec.concepts.length, s.kindConcept, s.conceptsCount))
  if (sec.reference.length) add(icons.reference, s.groupReference, '#reference', counted(sec.reference.length, s.skillCountOne, s.skillsCount))
  if (sec.agents.length) add(icons.agents, s.groupAgents, '#plugin-agents', counted(sec.agents.length, s.agentCountOne, s.agentsCount))
  const headings = [
    { id: 'install', title: s.install },
    { id: 'purpose', title: s.purpose },
    ...(contents.length ? [{ id: 'contents', title: s.contentsTitle }] : []),
    ...lists.map(([id, title]) => ({ id, title })),
    ...(p.hooks ? [{ id: 'hooks', title: s.hooks }] : []),
  ]
  return (
    <DocsPage
      lang={lang}
      row={`docs/plugins/${p.name}/`}
      section={s.navPlugins}
      crumbs={[{ title: s.navPlugins, href: 'docs/plugins/' }, { title: shortName(p) }]}
      title={p.displayName}
      edit=".claude-plugin/marketplace.json"
      headings={headings}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <Block id="install" title={s.install}>
        {p.ownerOnly ? (
          <Typography preset="body" as="p">{s.noInstallOwner}</Typography>
        ) : (
          <InstallCommand command={installCommand(p.name)} copyLabel={s.copy} copiedLabel={s.copied} failedLabel={s.copyFailed} />
        )}
      </Block>
      <Block id="purpose" title={s.purpose}>
        <Typography preset="body" as="p">{p.description}</Typography>
        <Typography preset="body" as="p">{s.version} {p.version}</Typography>
      </Block>
      {contents.length ? (
        <Block id="contents" title={s.contentsTitle}>
          <CardGrid columns={2}>
            {contents.map(([icon, title, href, meta]) => (
              <Card key={href} title={title} href={href.startsWith('#') ? href : `${basePath()}/${lang}/${href}`} icon={<ContentIcon icon={icon} />} meta={meta} />
            ))}
          </CardGrid>
        </Block>
      ) : null}
      {lists.map(([id, title, cards]) => (
        <Block key={id} id={id} title={title}>
          <CardGrid columns={2}>{cards}</CardGrid>
        </Block>
      ))}
      {p.hooks ? (
        <Block id="hooks" title={s.hooks}>
          <CardGrid columns={2}>
            {p.hooks.map((h: string) => <Card key={h} title={h} titleStyle="mono" variant="filled" />)}
          </CardGrid>
          <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
            + {p.oxCount} {s.oxlintRules} (<code>plugins/guard/oxlint-plugins</code>).
          </Typography>
        </Block>
      ) : null}
    </DocsPage>
  )
}
