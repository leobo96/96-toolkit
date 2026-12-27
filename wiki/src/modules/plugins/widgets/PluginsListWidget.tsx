import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { curated } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Block } from '../../_shared/ui/Heading'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { pluginCard } from '../pluginCard'

export function PluginsListWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row="docs/plugins/"
      section={s.navPlugins}
      crumbs={[{ title: s.navPlugins }, { title: s.allPlugins }]}
      title={s.navPlugins}
      edit=".claude-plugin/marketplace.json"
      headings={data.groups.map((g: any) => ({ id: g.id, title: curated(lang, g.id, g.title) }))}
    >
      {data.groups.map((g: any) => (
        <Block key={g.id} id={g.id} title={curated(lang, g.id, g.title)}>
          <CardGrid columns={2}>{g.plugins.map((name: string) => pluginCard(lang, pluginByName[name], { summary: true }))}</CardGrid>
        </Block>
      ))}
    </DocsPage>
  )
}
