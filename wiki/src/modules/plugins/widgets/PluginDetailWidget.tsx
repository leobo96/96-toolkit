import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data, skillByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { installCommand, shortName } from '../../_shared/lib/model'
import { Block } from '../../_shared/ui/Heading'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { counted } from '../pluginMeta'

export function PluginDetailWidget({ lang, p }: { lang: Lang; p: any }) {
  const s = t(lang)
  const sec = p.sections
  const skillPage = (name: string) => `docs/plugins/${p.name}/skills/${name}/`
  const commands = p.name === 'admin' ? data.commands.length : 0
  // [icon, title, href, count line]
  const contents: Array<[string, string, string, string?]> = []
  const add = (icon: string, title: string, href: string, meta?: string) => contents.push([icon, title, href, meta])
  const icons = data.icons.contents
  if (sec.startHere) add(icons['get-started'], s.groupGetStarted, `docs/plugins/${p.name}/get-started/`)
  if (commands) add(icons.commands, s.allCommands, 'docs/commands/', counted(commands, s.commandCountOne, s.metaCommands))
  if (sec.guides.length) add(icons.guides, s.useCases, skillPage(sec.guides[0]), counted(sec.guides.length, s.kindUseCase, s.useCasesCount))
  if (sec.concepts.length) add(icons.concepts, s.groupConcepts, `docs/concepts/${sec.concepts[0]}/`, counted(sec.concepts.length, s.kindConcept, s.conceptsCount))
  if (sec.reference.length) {
    const first = sec.reference.map((n: string) => skillByName[n].name).sort()[0]
    add(icons.reference, s.groupReference, skillPage(first), counted(sec.reference.length, s.skillCountOne, s.skillsCount))
  }
  if (sec.agents.length) add(icons.agents, s.groupAgents, `docs/agents/${sec.agents[0]}/`, counted(sec.agents.length, s.agentCountOne, s.agentsCount))
  const headings = [
    { id: 'install', title: s.install },
    { id: 'purpose', title: s.purpose },
    ...(contents.length ? [{ id: 'contents', title: s.contentsTitle }] : []),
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
          <Typography preset="body" as="p">{s.noInstallOwner} ({p.ownerPieceCount} {s.ownerPieces}.)</Typography>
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
              <Card key={href} title={title} href={`${basePath()}/${lang}/${href}`} icon={<ContentIcon icon={icon} />} meta={meta} />
            ))}
          </CardGrid>
        </Block>
      ) : null}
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
