import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data, skillByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Block } from '../../_shared/ui/Heading'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { skillHref } from '../../skills/widgets/SkillCard'

export function AgentDetailWidget({ lang, agent }: { lang: Lang; agent: any }) {
  const s = t(lang)
  const icons = data.icons.contract
  const agentHref = (name: string) => `${basePath()}/${lang}/docs/agents/${name}/`
  // The orchestrator reports to itself: no link back to this page.
  const other = (name: string | null) => (name && name !== agent.name ? agentHref(name) : undefined)
  const contract = [
    {
      icon: icons['reports-to'],
      title: s.reportsTo,
      value: agent.reportsTo === agent.name ? `${agent.reportsTo} ${s.orchestrator}` : agent.reportsTo || s.notDeclared,
      href: other(agent.reportsTo),
    },
    { icon: icons['can-spawn'], title: s.canSpawn, value: agent.canSpawn ? s.yes : s.no },
    { icon: icons.pair, title: s.pair, value: agent.pair || s.noPair, href: other(agent.pair) },
  ]
  return (
    <DocsPage
      lang={lang}
      row="docs/agents/"
      section={s.navReference}
      crumbs={[{ title: s.navReference }, { title: s.allAgents, href: 'docs/agents/' }]}
      title={agent.name}
      mono
      edit={agent.edit}
      headings={[
        { id: 'role', title: s.agentRole },
        { id: 'contract', title: s.contractTitle },
        { id: 'preloaded', title: s.preloaded },
      ]}
    >
      <Block id="role" title={s.agentRole}>
        <Typography preset="body">{agent.description}</Typography>
      </Block>
      <Block id="contract" title={s.contractTitle}>
        <CardGrid columns={2}>
          {contract.map((c) => (
            <Card key={c.title} title={c.title} titleStyle="mono" variant={c.href ? 'outlined' : 'filled'} href={c.href} icon={<ContentIcon icon={c.icon} />} meta={c.value} />
          ))}
        </CardGrid>
      </Block>
      <Block id="preloaded" title={s.preloaded}>
        <CardGrid columns={2}>
          {agent.preloaded.map((x: any) => (
            <Card
              key={x.name}
              title={x.name}
              titleStyle="mono"
              variant={x.plugin ? 'outlined' : 'filled'}
              href={x.plugin ? skillHref(lang, x) : undefined}
              icon={x.plugin ? <ContentIcon icon={data.icons.skills[skillByName[x.name].name]} /> : undefined}
              meta={x.plugin ?? undefined}
            />
          ))}
        </CardGrid>
      </Block>
    </DocsPage>
  )
}
