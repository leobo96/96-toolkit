import { DocsPage } from '../../_shared/ui/docs/DocsPage'
import { t, type Lang } from '../../_shared/lib/i18n'
import { sanitizeHtml } from '../../_shared/lib/sanitize'

export function StartWidget({ lang, html, s }: { lang: Lang; html: string; s: ReturnType<typeof t> }) {
  return (
    <DocsPage
      lang={lang}
      sidebar={{ groups: [] }}
      href="start/"
      crumbs={[{ title: s.groupToolkit }, { title: s.startTitle }]}
      type={s.typeGetStarted}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeGetStarted]]}
      title={s.startTitle}
      edit="wiki/content/en/start.md"
      headings={[]}
    >
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
    </DocsPage>
  )
}
