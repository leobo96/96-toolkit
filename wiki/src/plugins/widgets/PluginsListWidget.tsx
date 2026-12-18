import { DocsPage } from '../../docs/widgets/DocsPage'
import { PluginRow } from '../../modules/shared/ui/ui'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../modules/shared/lib/i18n'
import { toolkitSidebar } from '../../modules/shared/lib/model'

export function PluginsListWidget({ lang, data, pluginByName }: { lang: Lang, data: any, pluginByName: any }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="plugins/"
      crumbs={[{ title: s.groupToolkit }, { title: s.navPlugins }]}
      type={s.typeNavigation}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeNavigation]]}
      title={s.navPlugins}
      tracked={false}
      headings={data.groups.map((g: any) => ({ id: g.id, title: g.title }))}
    >
      <p className="font-mono text-13 text-text-secondary">{s.ownerLine}</p>
      {data.groups.map((g: any) => (
        <div key={g.id} className="flex flex-col gap-8">
          <Typography preset="entryTitleCompact" as="h3">{g.title}</Typography>
          <ul>
            {g.plugins.map((name: string) => (
              <PluginRow key={name} lang={lang} plugin={pluginByName[name]} />
            ))}
          </ul>
        </div>
      ))}
    </DocsPage>
  )
}
