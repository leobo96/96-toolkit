import { DocsPage } from '../../_shared/ui/docs/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { LinkList } from '@leobo96/design-system/src/components/LinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { data, pluginByName } from '../../_shared/data/data'
import { isLang, t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'

export const Route = createFileRoute('/$lang/plugins/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Plugins — 96 Toolkit*' }] }),
  component: PluginsIndex,
})

function PluginsIndex() {
  const { lang } = Route.useLoaderData()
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
      <Typography preset="controlLabel" as="p">{s.ownerLine}</Typography>
      {data.groups.map((g: any) => (
        <IndexSection key={g.id} id={g.id} title={g.title}>
          <LinkList
            items={g.plugins.map((name: string) => ({
              href: `${basePath()}/${lang}/plugins/${name}/`,
              label: pluginByName[name].displayName,
              description: pluginByName[name].description,
              meta: pluginByName[name].ownerOnly ? `owner · ${s.listedNotOffered}` : `${pluginByName[name].skillCount} ${s.skillsCount}`,
              titlePreset: "entryTitleCompact",
              titleClassName: "phone:w-sidebar",
              descriptionClassName: "text-text-secondary",
              metaClassName: "font-mono text-13 text-text-secondary",
            }))}
          />
        </IndexSection>
      ))}
    </DocsPage>
  )
}
