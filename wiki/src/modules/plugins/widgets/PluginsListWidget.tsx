import { DocsPage } from '../../docs/widgets/DocsPage'
import { LinkRow } from '@leobo96/design-system/src/components/LinkRow'
import { basePath } from '../../_shared/data/data'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'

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
              <li key={name}>
                <LinkRow
                  href={`${basePath()}/${lang}/plugins/${name}/`}
                  title={pluginByName[name].displayName}
                  description={pluginByName[name].description}
                  meta={
                    pluginByName[name].ownerOnly
                      ? `owner · ${s.listedNotOffered}`
                      : `${pluginByName[name].skillCount} ${s.skillsCount}`
                  }
                  titleClassName="font-serif text-entryTitleCompact phone:w-sidebar"
                  descriptionClassName="text-text-secondary"
                  metaClassName="font-mono text-13 text-text-secondary"
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </DocsPage>
  )
}
