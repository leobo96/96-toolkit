import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../components/docs/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { hrefFor } from '../../../components/docs/Sidebar'
import { concepts } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'
import { toolkitSidebar } from '../../../lib/model'

export const Route = createFileRoute('/$lang/concepts/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Concepts — 96 Toolkit*' }] }),
  component: ConceptsIndex,
})

function ConceptsIndex() {
  const { lang } = Route.useLoaderData()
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
      <p className="text-intro">{s.conceptsLede}</p>
      <IndexSection id="concepts" title={s.navConcepts}>
        <ul>
          {concepts.map((c: any) => (
            <li key={c.slug}>
              <a href={hrefFor(lang, `concepts/${c.slug}/`)} className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline">
                <span className="font-serif text-entryTitleCompact">{c.title}</span>
                <span className="text-text-secondary">{c.lede}</span>
              </a>
            </li>
          ))}
        </ul>
      </IndexSection>
    </DocsPage>
  )
}
