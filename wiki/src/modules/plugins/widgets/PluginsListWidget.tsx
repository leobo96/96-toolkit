import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { data, pluginByName } from '../../_shared/data/data'
import { curated, pluginSummary } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { docsSidebar } from '../../_shared/lib/model'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function PluginsListWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar()}
      href="docs/plugins/"
      crumbs={[{ title: s.groupToolkit, href: 'docs/' }, { title: s.navPlugins }]}
      type={s.typeNavigation}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeNavigation]]}
      title={s.navPlugins}
      tracked={false}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={data.groups.map((g: any) => ({ id: g.id, title: curated(lang, g.id, g.title) }))}
    >
      <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.ownerLine}</Typography>
      {/*
        Grouped by purpose: one IndexSection per group, each a LinkList of
        plugins. GroupedLinkList owns the row classes; call sites pass fully
        formed hrefs.
      */}
      <GroupedLinkList
        groups={data.groups.map((g: any) => ({
          id: g.id,
          title: curated(lang, g.id, g.title),
          items: g.plugins.map((name: string) => ({
            href: `${basePath()}/${lang}/docs/plugins/${name}/`,
            label: pluginByName[name].displayName,
            description: pluginSummary(lang, name, pluginByName[name].description),
            meta: pluginByName[name].ownerOnly
              ? s.ownerShort
              : pluginByName[name].skillCount === 0
                ? undefined
                : `${pluginByName[name].skillCount} ${pluginByName[name].skillCount === 1 ? s.skillCountOne : s.skillsCount}`,
          }))
        }))}
      />
    </DocsPageLayout>
  )
}
