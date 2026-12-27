import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data, pluginByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Block } from '../../_shared/ui/Heading'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'

export function AgentsListWidget({ lang, agents }: { lang: Lang; agents: any[] }) {
  const s = t(lang)
  // Agents come sorted by name, so plugins follow their first agent.
  const plugins = [...new Set(agents.map((a) => a.plugin))].map((name) => pluginByName[name])
  return (
    <DocsPage
      lang={lang}
      row="docs/agents/"
      section={s.navReference}
      crumbs={[{ title: s.navReference }, { title: s.allAgents }]}
      title={s.allAgents}
      edit="plugins/management/agents.md"
      headings={plugins.map((p) => ({ id: p.name, title: p.displayName }))}
    >
      {lang === 'it' ? <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
      {plugins.map((p) => (
        <Block key={p.name} id={p.name} title={p.displayName}>
          <CardGrid columns={2}>
            {agents.filter((a) => a.plugin === p.name).map((a) => (
              <Card
                key={a.name}
                title={a.name}
                titleStyle="mono"
                href={`${basePath()}/${lang}/docs/agents/${a.name}/`}
                icon={<ContentIcon icon={data.icons.agents[a.name]} />}
                line={data.agentLines[a.name]}
              />
            ))}
          </CardGrid>
        </Block>
      ))}
    </DocsPage>
  )
}
