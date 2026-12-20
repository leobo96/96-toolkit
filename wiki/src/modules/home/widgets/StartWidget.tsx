import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { Prose } from '@leobo96/design-system/src/components/Prose/Prose'
import { t, type Lang } from '../../_shared/lib/i18n'
import { sanitizeHtml } from '../../_shared/lib/sanitize'
import { basePath } from '../../_shared/data/data'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function StartWidget({ lang, html, s }: { lang: Lang; html: string; s: ReturnType<typeof t> }) {
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={{ groups: [] }}
      href="start/"
      crumbs={[{ title: s.groupToolkit }, { title: s.startTitle }]}
      type={s.typeGetStarted}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeGetStarted]]}
      title={s.startTitle}
      edit="wiki/content/en/start.md"
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={[]}
    >
      <Prose dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
    </DocsPageLayout>
  )
}
