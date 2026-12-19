import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { basePath } from '../../data/data'
import { headingsOf, localize } from '../../lib/headings'
import { t, type Lang } from '../../lib/i18n'
import { toolkitSidebar } from '../../lib/model'
import { sanitizeHtml } from '../../lib/sanitize'
import { prevNext } from '../../lib/sidebar.js'

// FAQ and Troubleshooting share one shape: curated markdown with one h2 per entry.
export function ResourcePage({
  lang, slug, title, chip, html, updated, edit,
}: { lang: Lang; slug: string; title: string; chip: string; html: string; updated?: string | null; edit?: string }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={toolkitSidebar()}
      href={`resources/${slug}/`}
      crumbs={[{ title: s.navResources }, { title }]}
      type={chip}
      where={[[s.whereLabelSection, s.navResources], [s.whereLabelType, chip]]}
      title={title}
      updated={updated}
      edit={edit}
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={headingsOf(html)}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: sanitizeHtml(localize(html, lang, basePath())) }} />
    </DocsPageLayout>
  )
}
