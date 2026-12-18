import { DocsPage } from '../../docs/widgets/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../modules/shared/lib/i18n'
import { toolkitSidebar } from '../../modules/shared/lib/model'

export function AgentsListWidget({ lang, agents }: { lang: Lang; agents: any[] }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="agents/"
      crumbs={[{ title: s.navReference }, { title: s.allAgents }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allAgents}
      tracked={false}
      headings={[]}
    >
      {lang === 'it' ? <Typography preset="controlLabel" as="p">{s.dataInEnglish}</Typography> : null}
      <IndexSection id="agents" title={s.allAgents}>
        <ul>
          {agents.map((a: any) => (
            <li key={a.name}>
              <a href={`/${lang}/agents/${a.name}/`} className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline">
                <span className="shrink-0 break-words">
                  <Typography preset="entryTitleCompact" as="span">{a.name}</Typography>
                </span>
                <span className="flex-1">
                  <Typography preset="intro" as="span">{a.description}</Typography>
                </span>
                <span className="shrink-0">
                  <Typography preset="controlLabel" as="span">{a.plugin}</Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </IndexSection>
    </DocsPage>
  )
}
