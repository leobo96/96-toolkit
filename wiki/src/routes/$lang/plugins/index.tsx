import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../components/docs/DocsPage'
import { PluginRow } from '../../../components/ui'
import { data, pluginByName } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'
import { toolkitSidebar } from '../../../lib/model'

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
        <section key={g.id} className="flex flex-col gap-8">
          <h2 id={g.id} className="scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">{g.title}</h2>
          <ul>
            {g.plugins.map((name: string) => (
              <PluginRow key={name} lang={lang} plugin={pluginByName[name]} />
            ))}
          </ul>
        </section>
      ))}
    </DocsPage>
  )
}
