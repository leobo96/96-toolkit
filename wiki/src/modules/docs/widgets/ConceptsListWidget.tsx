import { DocsPage } from './DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { LinkList } from '@leobo96/design-system/src/components/LinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'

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
      <IndexSection id="concepts" title={s.navConcepts}>
        <LinkList
          items={concepts.map((c: any) => ({
            href: `/${lang}/concepts/${c.slug}/`,
            label: c.title,
            description: c.lede,
            titleClassName: "font-serif text-entryTitleCompact",
            descriptionClassName: "text-text-secondary",
          }))}
        />
      </IndexSection>
    </DocsPage>
  )
}
