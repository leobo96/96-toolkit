import { DocsPage } from '../../widgets/docs/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../shared/lib/i18n'
import { toolkitSidebar } from '../../shared/lib/model'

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
        <ul>
          {concepts.map((c: any) => (
            <li key={c.slug}>
              <a href={`/${lang}/concepts/${c.slug}/`} className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline">
                <Typography preset="entryTitleCompact" as="span">{c.title}</Typography>
                <Typography preset="intro" as="span">{c.lede}</Typography>
              </a>
            </li>
          ))}
        </ul>
      </IndexSection>
    </DocsPage>
  )
}
