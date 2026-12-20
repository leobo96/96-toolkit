import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'
import { basePath } from '../../_shared/data/data'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function AgentsListWidget({ lang, agents }: { lang: Lang; agents: any[] }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={toolkitSidebar()}
      href="agents/"
      crumbs={[{ title: s.navReference }, { title: s.allAgents }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allAgents}
      tracked={false}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={[]}
    >
      {lang === 'it' ? <Typography preset="controlLabel" as="p">{s.dataInEnglish}</Typography> : null}
      <GroupedLinkList
        items={agents.map((a: any) => ({
          href: `/${lang}/agents/${a.name}/`,
          label: a.name,
          description: a.description,
          meta: a.plugin,
          titleClassName: "font-mono text-14 break-words phone:w-size-sidebar-width",
          descriptionClassName: "text-text-secondary",
          metaClassName: "font-mono text-13 text-text-secondary",
        }))}
      />
    </DocsPageLayout>
  )
}
