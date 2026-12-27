import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { t, type Lang } from '../../_shared/lib/i18n'
import { headingsOf } from '../../_shared/lib/headings'
import { sanitizeHtml } from '../../_shared/lib/sanitize'
import { DocsPage } from '../../_shared/ui/DocsPage'

export function ConceptDetailWidget({ lang, concept }: { lang: Lang; concept: any }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row="docs/concepts/"
      section={s.navConcepts}
      crumbs={[{ title: s.navConcepts, href: 'docs/concepts/' }]}
      title={concept.title}
      edit={concept.edit}
      headings={headingsOf(concept.html)}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: sanitizeHtml(concept.html) }} />
    </DocsPage>
  )
}
