import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../features/docs/components/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { PluginRow } from '../../../shared/ui/ui'
import { data, pluginByName } from '../../../shared/data/data'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'
import { toolkitSidebar } from '../../../shared/lib/model'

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
      <p className="font-mono text-13 text-text-secondary">{s.ownerLine}</p>
      {data.groups.map((g: any) => (
        <IndexSection key={g.id} id={g.id} title={g.title}>
          <ul>
            {g.plugins.map((name: string) => (
              <PluginRow key={name} lang={lang} plugin={pluginByName[name]} />
            ))}
          </ul>
        </IndexSection>
      ))}
    </DocsPage>
  )
}
