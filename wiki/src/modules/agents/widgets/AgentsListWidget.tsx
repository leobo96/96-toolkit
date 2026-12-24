import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { docsSidebar } from '../../_shared/lib/model'
import { basePath } from '../../_shared/data/data'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function AgentsListWidget({ lang, agents }: { lang: Lang; agents: any[] }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar()}
      href="docs/agents/"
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
      {lang === 'it' ? <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
      <GroupedLinkList
        variant="stacked"
        items={agents.map((a: any) => ({
          href: `${basePath()}/${lang}/docs/agents/${a.name}/`,
          label: a.name,
          description: a.description,
          meta: a.plugin,
          titleClassName: "font-mono text-regular break-words phone:w-sidebar",
          descriptionClassName: "text-text-secondary",
          metaClassName: "font-mono text-small text-text-secondary",
        }))}
      />
    </DocsPageLayout>
  )
}
