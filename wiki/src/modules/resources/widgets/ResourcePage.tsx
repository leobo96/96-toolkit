import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { Prose } from '@leobo96/design-system/src/components/Prose/Prose'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { basePath } from '../../_shared/data/data';
import { headingsOf, localize } from '../../_shared/lib/headings';
import { t, type Lang } from '../../_shared/lib/i18n';
import { toolkitSidebar } from '../../_shared/lib/model';
import { sanitizeHtml } from '../../_shared/lib/sanitize';
import { prevNext } from '../../_shared/lib/sidebar.js';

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
      <Prose dangerouslySetInnerHTML={{ __html: sanitizeHtml(localize(html, lang, basePath())) }} />
    </DocsPageLayout>
  )
}
