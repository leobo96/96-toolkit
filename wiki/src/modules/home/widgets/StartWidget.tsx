import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Prose } from '../../_shared/ui/Prose'
import { basePath } from '../../_shared/data/data'
import { prevNext } from '../../_shared/lib/sidebar.js'
import { docsSidebar } from '../../_shared/lib/model'
import { headingsOf } from '../../_shared/lib/headings'

export function StartWidget({ lang, html, s }: { lang: Lang; html: string; s: ReturnType<typeof t> }) {
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar()}
      href="docs/"
      crumbs={[{ title: s.groupToolkit }, { title: s.startTitle }]}
      type={s.startTitle}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeGetStarted]]}
      title={s.startTitle}
      edit="wiki/content/en/start.md"
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={headingsOf(html)}
    >
      <Prose html={html} copy={s.copy} copied={s.copied} />
    </DocsPageLayout>
  )
}
