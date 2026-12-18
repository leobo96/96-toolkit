import { DocsPage } from './DocsPage'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { basePath } from '../../_shared/data/data'
import { headingsOf, localize } from '../../_shared/lib/headings'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'

// FAQ and Troubleshooting share one shape: curated markdown with one h2 per entry.
export function ResourcePage({
  lang, slug, title, chip, html, updated, edit,
}: { lang: Lang; slug: string; title: string; chip: string; html: string; updated?: string | null; edit?: string }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href={`resources/${slug}/`}
      crumbs={[{ title: s.navResources }, { title }]}
      type={chip}
      where={[[s.whereLabelSection, s.navResources], [s.whereLabelType, chip]]}
      title={title}
      updated={updated}
      edit={edit}
      headings={headingsOf(html)}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: localize(html, lang, basePath()) }} />
    </DocsPage>
  )
}
