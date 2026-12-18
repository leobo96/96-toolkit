import { DocsPage } from './DocsPage'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { basePath } from '../../shared/data/data'
import { headingsOf, localize } from '../../shared/lib/headings'
import { t, type Lang } from '../../shared/lib/i18n'
import { toolkitSidebar } from '../../shared/lib/model'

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
      <FallbackNote text={s.fallback} />
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: localize(html, lang, basePath()) }} />
    </DocsPage>
  )
}
