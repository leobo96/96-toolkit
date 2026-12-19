import { DocsPage } from './DocsPage'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../data/data'
import { t, type Lang } from '../../lib/i18n'
import { toolkitSidebar } from '../../lib/model'

export function ConceptsListWidget({ lang, concepts }: { lang: Lang; concepts: any[] }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="concepts/"
      crumbs={[{ title: s.groupToolkit }, { title: s.navConcepts }]}
      type={s.typeNavigation}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeNavigation]]}
      title={s.navConcepts}
      tracked={false}
      headings={[]}
    >
      <Typography preset="intro">{s.conceptsLede}</Typography>
      <GroupedLinkList
        items={concepts.map((c: any) => ({
          href: `${basePath()}/${lang}/concepts/${c.slug}/`,
          label: c.title,
          description: c.lede,
          titlePreset: "entryTitleCompact",
        }))}
      />
    </DocsPage>
  )
}
