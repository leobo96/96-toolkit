import { t, type Lang } from '../../_shared/lib/i18n'
import { headingsOf } from '../../_shared/lib/headings'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { Prose } from '../../_shared/ui/Prose'

export function StartWidget({ lang, html }: { lang: Lang; html: string }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row="docs/"
      section={s.groupGetStarted}
      crumbs={[{ title: s.groupGetStarted }, { title: s.startTitle }]}
      title={s.startTitle}
      edit={`wiki/content/${lang}/start.md`}
      headings={headingsOf(html)}
    >
      <Prose html={html} copy={s.copy} copied={s.copied} failed={s.copyFailed} />
    </DocsPage>
  )
}
