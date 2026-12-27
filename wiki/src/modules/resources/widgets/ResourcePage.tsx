import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { basePath } from '../../_shared/data/data'
import { headingsOf, localize } from '../../_shared/lib/headings'
import { t, type Lang } from '../../_shared/lib/i18n'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { Prose } from '../../_shared/ui/Prose'

// FAQ and Troubleshooting share one shape: curated markdown with one h2 per entry.
export function ResourcePage({
  lang, slug, title, html, edit,
}: { lang: Lang; slug: string; title: string; html: string; edit: string }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row={`docs/resources/${slug}/`}
      section={s.navResources}
      crumbs={[{ title: s.navResources }, { title }]}
      title={title}
      edit={edit}
      headings={headingsOf(html)}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <div className="prose-entries">
        <Prose html={localize(html, lang, basePath())} copy={s.copy} copied={s.copied} failed={s.copyFailed} />
      </div>
    </DocsPage>
  )
}
